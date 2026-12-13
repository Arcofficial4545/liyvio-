"use client";

import Image from "next/image";
import { Check, Lock, Mic, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Badge } from "@/components/ui/primitives";
import { ScoreRing } from "@/components/vignettes";
import { track } from "@/lib/analytics";
import { cn, formatClock } from "@/lib/utils";
import { saasScene } from "./scenes/saas";
import { storeScene } from "./scenes/store";
import { universityScene } from "./scenes/university";
import { STAGE_H, STAGE_W, type Line, type Outcome, type Scene, type SceneId } from "./types";

/* eslint-disable @typescript-eslint/no-explicit-any */
type AnyScene = Scene<any>;

export const scenes: Record<SceneId, AnyScene> = { saas: saasScene, store: storeScene, university: universityScene };
/** Tabs read SaaS | Store | University; autoplay starts with University (Urdu is the most distinctive). */
const TAB_ORDER: SceneId[] = ["saas", "store", "university"];
const PLAY_ORDER: SceneId[] = ["university", "saas", "store"];
const START_DELAY = 600;
const FADE = 0.2;

/* ------------------------------------------------------------------ pure frame derivation */

type Frame = {
  connecting: boolean;
  clock: number;
  lines: number;
  liyvio: "listening" | "thinking" | "speaking";
  visitorSpeaking: boolean;
  log: { text: string; done: boolean; guard?: boolean }[];
  outcomes: boolean;
  product: unknown;
};

function deriveFrame(scene: AnyScene, t: number): Frame {
  const speaking = (who: Line["who"]) => scene.lines.some((l) => l.who === who && t >= l.at && t < l.at + l.dur);
  const thinking = scene.thinks.some(([at, dur]) => t >= at && t < at + dur);
  const log = [
    ...scene.moves.filter((m) => m.log && t >= m.at).map((m) => ({ at: m.at, text: m.log!, done: t >= m.at + 0.3, guard: false as boolean | undefined })),
    ...(scene.notes ?? []).filter((n) => t >= n.at).map((n) => ({ at: n.at, text: n.text, done: true, guard: n.guard })),
  ]
    .sort((a, b) => a.at - b.at)
    .map(({ text, done, guard }) => ({ text, done, guard }));
  return {
    connecting: t < 0.8,
    clock: Math.max(0, Math.floor(t - 0.8)),
    lines: scene.lines.filter((l) => t >= l.at).length,
    liyvio: thinking ? "thinking" : speaking("liyvio") ? "speaking" : "listening",
    visitorSpeaking: speaking("visitor"),
    log,
    outcomes: t >= scene.outcomesAt,
    product: scene.product(t),
  };
}

const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

/* ------------------------------------------------------------------ component */

type Props = {
  /** Single-scene mode (product and solutions pages): no switcher, the scene loops. */
  only?: SceneId;
  className?: string;
};

export default function LiveSessionDemo({ only, className }: Props) {
  const [sceneId, setSceneId] = useState<SceneId>(only ?? PLAY_ORDER[0]);
  const scene = scenes[sceneId];
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [frame, setFrame] = useState<Frame>(() => deriveFrame(scene, 0));

  const tRef = useRef(0);
  const sceneRef = useRef<AnyScene>(scene);
  const frameKey = useRef("");
  const visible = useRef(true);
  const started = useRef(false);
  const userPaused = useRef(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const scaleRef = useRef(1);
  const lastRipple = useRef(-1);
  const lastPoint = useRef<{ x: number; y: number }>({ x: STAGE_W * 0.72, y: STAGE_H * 0.78 });
  const highlighted = useRef<Element | null>(null);

  /* Reduced motion: no autoplay, final frames. */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* Scale the 840×560 stage to its column. */
  useEffect(() => {
    const fit = fitRef.current;
    if (!fit) return;
    const ro = new ResizeObserver(([entry]) => {
      const scale = entry.contentRect.width / STAGE_W;
      scaleRef.current = scale;
      if (stageRef.current) stageRef.current.style.transform = `scale(${scale})`;
    });
    ro.observe(fit);
    return () => ro.disconnect();
  }, []);

  /* Pause off-screen. */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const goTo = useCallback((id: SceneId, t = 0) => {
    sceneRef.current = scenes[id];
    tRef.current = t;
    lastRipple.current = -1;
    frameKey.current = "";
    setSceneId(id);
  }, []);

  /** Imperative per-frame work: cursor, ripple, highlight, chip, progress, crossfade. */
  const paint = useCallback((sc: AnyScene, t: number) => {
    const stage = stageRef.current;
    const cursor = cursorRef.current;
    if (!stage || !cursor) return;
    const scale = scaleRef.current || 1;
    const sRect = stage.getBoundingClientRect();
    const find = (id: string) => stage.querySelector<HTMLElement>(`[data-target="${id}"]`);
    const centre = (el: HTMLElement | null) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: (r.left - sRect.left + r.width / 2) / scale, y: (r.top - sRect.top + r.height / 2) / scale, r };
    };

    const moves = sc.moves;
    let idx = -1;
    for (let i = 0; i < moves.length; i++) {
      const start = Math.max(i > 0 ? moves[i - 1].at : 0, moves[i].at - 0.75);
      if (t >= start) idx = i;
    }

    let x = lastPoint.current.x;
    let y = lastPoint.current.y;
    if (idx >= 0) {
      const mv = moves[idx];
      const start = Math.max(idx > 0 ? moves[idx - 1].at : 0, mv.at - 0.75);
      const to = centre(find(mv.target));
      const fromEl = idx > 0 ? centre(find(moves[idx - 1].target)) : null;
      const from = fromEl ?? { x: STAGE_W * 0.72, y: STAGE_H * 0.78 };
      if (to) {
        const p = Math.min(1, Math.max(0, (t - start) / Math.max(0.01, mv.at - start)));
        const e = easeInOut(p);
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const arc = Math.sin(Math.PI * e) * Math.hypot(dx, dy) * 0.12;
        const len = Math.hypot(dx, dy) || 1;
        x = from.x + dx * e + (-dy / len) * arc;
        y = from.y + dy * e + (dx / len) * arc;
        lastPoint.current = { x, y };
      }
    } else {
      x = STAGE_W * 0.72;
      y = STAGE_H * 0.78;
      lastPoint.current = { x, y };
    }
    cursor.style.transform = `translate3d(${x - 3}px, ${y - 2}px, 0)`;
    cursor.style.opacity = t >= 0.8 ? "1" : "0";

    // Click ripple once per move.
    for (let i = 0; i < moves.length; i++) {
      if (moves[i].click && t >= moves[i].at && t < moves[i].at + 0.4 && lastRipple.current < i) {
        lastRipple.current = i;
        const rip = rippleRef.current;
        if (rip) {
          rip.style.animation = "none";
          void rip.offsetWidth;
          rip.style.animation = "click-ring 360ms var(--ease-out) forwards";
        }
      }
    }

    // Highlight + chip: the most recent arrived move, until the next one starts travelling.
    let active = -1;
    for (let i = 0; i < moves.length; i++) {
      const next = moves[i + 1];
      const until = next ? Math.max(moves[i].at, next.at - 0.75) : moves[i].at + 2.6;
      if (t >= moves[i].at && t < until) active = i;
    }
    const chip = chipRef.current;
    const target = active >= 0 && moves[active].chip ? find(moves[active].target) : null;
    if (highlighted.current && highlighted.current !== target) highlighted.current.removeAttribute("data-highlighted");
    if (target) {
      target.setAttribute("data-highlighted", "true");
      highlighted.current = target;
      const r = target.getBoundingClientRect();
      const cx = (r.left - sRect.left) / scale;
      const cy = (r.top - sRect.top) / scale;
      if (chip) {
        if (chip.textContent !== moves[active].chip) chip.textContent = moves[active].chip!;
        const top = cy < 40 ? cy + r.height / scale + 10 : cy - 30;
        chip.style.transform = `translate3d(${Math.min(Math.max(cx - 3, 8), STAGE_W - 220)}px, ${top}px, 0)`;
        chip.style.opacity = "1";
      }
    } else {
      highlighted.current = null;
      if (chip) chip.style.opacity = "0";
    }

    if (progressRef.current) progressRef.current.style.transform = `scaleX(${Math.min(1, t / sc.duration)})`;
    if (fadeRef.current) {
      const o = Math.min(1, t / FADE, (sc.duration - t) / FADE);
      fadeRef.current.style.opacity = String(Math.max(0, o));
    }
  }, []);

  /* The clock. */
  useEffect(() => {
    if (reduced && !started.current) {
      // Final frame for the current scene.
      const sc = sceneRef.current;
      const t = sc.duration - 0.6;
      tRef.current = t;
      const f = { ...deriveFrame(sc, t), lines: sc.lines.length };
      setFrame(f);
      requestAnimationFrame(() => {
        paint(sc, t);
        if (fadeRef.current) fadeRef.current.style.opacity = "1";
      });
      return;
    }
    let raf = 0;
    let last = 0;
    let delay = started.current ? 0 : START_DELAY;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      if (delay > 0) {
        delay -= dt * 1000;
        return;
      }
      started.current = true;
      const running = playing && visible.current && !document.hidden;
      let sc = sceneRef.current;
      if (running) tRef.current += dt;
      if (tRef.current >= sc.duration) {
        const nextId = only ?? PLAY_ORDER[(PLAY_ORDER.indexOf(sc.id) + 1) % PLAY_ORDER.length];
        if (!only) track("hero_scene_change", { scene: nextId, via: "auto" });
        goTo(nextId);
        sc = sceneRef.current;
      }
      const t = tRef.current;
      const f = deriveFrame(sc, t);
      const key = JSON.stringify(f);
      if (key !== frameKey.current) {
        frameKey.current = key;
        setFrame(f);
      }
      paint(sc, t);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, reduced, only, goTo, paint]);

  const onTab = (id: SceneId) => {
    track("hero_scene_change", { scene: id, via: "click" });
    goTo(id);
    if (reduced && !started.current) {
      const sc = scenes[id];
      const t = sc.duration - 0.6;
      tRef.current = t;
      setFrame({ ...deriveFrame(sc, t), lines: sc.lines.length });
      requestAnimationFrame(() => paint(sc, t));
    }
  };

  const togglePlay = () => {
    if (reduced && !started.current) {
      started.current = true;
      userPaused.current = false;
      tRef.current = 0;
      frameKey.current = "";
      setReduced(false);
      setPlaying(true);
      return;
    }
    if (playing) track("hero_pause");
    userPaused.current = playing;
    setPlaying(!playing);
  };

  const showFinal = reduced && !started.current;
  const lines = scene.lines.slice(0, frame.lines);
  const shownLines = showFinal ? lines : lines.slice(-4);
  const current = lines[lines.length - 1];
  const product = frame.product;

  const tabs = useMemo(
    () =>
      TAB_ORDER.map((id) => {
        const s = scenes[id];
        return {
          value: id,
          controls: "demo-window",
          label: (
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              {s.kind} <span aria-hidden="true">·</span>
              <span lang={s.language} dir={s.language === "en" ? "ltr" : "rtl"} className={s.language === "en" ? "" : "font-arabic"}>
                {s.langLabel}
              </span>
              {s.beta && <Badge tone="beta">Beta</Badge>}
            </span>
          ),
        };
      }),
    [],
  );

  return (
    <section ref={rootRef} aria-label="Example of a Liyvio live session" className={cn("relative", className)}>
      {!only && (
        <div className="mb-6 flex items-center justify-center gap-2">
          <span className="hidden text-sm text-fg-3 md:inline">See it on:</span>
          <div className="no-scrollbar -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] md:mx-0 md:px-0">
            <SegmentedControl<SceneId> label="See it on" value={sceneId} onChange={onTab} items={tabs} progressRef={showFinal ? undefined : progressRef} />
          </div>
          <button type="button" className="icon-btn shrink-0" onClick={togglePlay} aria-label={showFinal ? "Play animation" : playing ? "Pause demo" : "Play demo"}>
            {playing && !showFinal ? <Pause size={18} strokeWidth={1.75} /> : <Play size={18} strokeWidth={1.75} />}
          </button>
        </div>
      )}
      {showFinal && (
        <div className="mb-4 flex justify-center">
          <button type="button" className="btn btn-secondary btn-sm" onClick={togglePlay}>
            <Play size={16} strokeWidth={1.75} /> Play animation
          </button>
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {scene.description}
      </p>

      {/* Window */}
      <div
        id="demo-window"
        className="relative overflow-hidden rounded-[28px] border border-line bg-surface shadow-[var(--shadow-window)]"
        aria-hidden="true"
      >
        <div className="flex h-11 items-center gap-3 border-b border-line-subtle px-4" dir="ltr">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="mx-auto flex h-7 min-w-0 max-w-[360px] flex-1 items-center gap-1.5 truncate rounded-lg bg-sunken px-3 font-mono text-[12px] text-fg-2">
            <Lock size={12} strokeWidth={1.75} className="shrink-0" />
            <span className="truncate">{scene.url(product)}</span>
          </span>
          <span className="flex shrink-0 items-center gap-2">
            {frame.connecting ? (
              <span className="font-mono text-[11px] text-fg-3">Connecting…</span>
            ) : (
              <span className="flex items-center gap-1.5 rounded-md bg-subtle px-2 py-1 font-mono text-[11px] font-medium tabular-nums tracking-[0.06em] text-accent">
                <span className="live-dot live-dot-sm" /> LIVE {formatClock(frame.clock)}
              </span>
            )}
            <span
              lang={scene.language}
              dir={scene.language === "en" ? "ltr" : "rtl"}
              className={cn("chip hidden h-6 text-[12px] sm:inline-flex", scene.language !== "en" && "font-arabic")}
            >
              {scene.langLabel}
            </span>
          </span>
        </div>

        <div ref={fadeRef} className="grid md:grid-cols-[minmax(0,1fr)_280px] lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Product stage */}
          <div ref={fitRef} className="relative w-full overflow-hidden" style={{ aspectRatio: `${STAGE_W} / ${STAGE_H}` }}>
            <div
              ref={stageRef}
              dir="ltr"
              lang="en"
              className="demo-stage absolute left-0 top-0 origin-top-left"
              style={{ width: STAGE_W, height: STAGE_H } as CSSProperties}
            >
              <scene.Product s={product} />
              <div ref={chipRef} className="demo-chip pointer-events-none absolute start-0 top-0 opacity-0" />
              <div ref={cursorRef} className="pointer-events-none absolute start-0 top-0 z-20 opacity-0 transition-opacity duration-200">
                <span ref={rippleRef} className="absolute left-[3px] top-[2px] size-6 rounded-full border-2 border-brand opacity-0" />
                <svg width="22" height="22" viewBox="0 0 24 24" className="drop-shadow-sm">
                  <path d="M4 2.5v17.2l4.6-4.4 2.9 6.4 3-1.4-2.9-6.3 6.3-.3L4 2.5Z" fill="var(--brand)" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <span className="absolute start-[18px] top-[18px] rounded-[6px] bg-action px-1.5 py-0.5 text-[11px] font-medium leading-4 text-on-action">Liyvio</span>
              </div>
            </div>
          </div>

          {/* Call panel (md+) */}
          <div className="hidden min-h-0 flex-col gap-4 border-s border-line-subtle bg-subtle p-4 md:flex">
            <div className="grid grid-cols-2 gap-2.5">
              <div className={cn("relative aspect-[4/3] overflow-hidden rounded-xl outline-2 outline-offset-0 transition-[outline-color]", frame.visitorSpeaking ? "outline-positive" : "outline-transparent")}>
                <Image src={scene.visitor.photo.src} alt="" fill sizes="170px" className="object-cover" />
                <span className="absolute bottom-1.5 start-1.5 flex items-center gap-1 rounded-md bg-black/55 px-1.5 py-0.5 text-[11px] font-medium text-white">
                  {scene.visitor.name}
                  <Mic size={11} strokeWidth={2} />
                </span>
              </div>
              <div className="surface-emphasis flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl bg-emphasis text-on-emphasis">
                <span className="live-orb size-14" data-active={frame.liyvio === "speaking" ? "true" : undefined}>
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="text-[11px] text-on-emphasis-2">
                  {frame.liyvio === "thinking" ? (
                    <span className="inline-flex items-center gap-1">
                      Thinking
                      <span className="think-dots">
                        <i />
                        <i />
                        <i />
                      </span>
                    </span>
                  ) : frame.liyvio === "speaking" ? (
                    "Speaking"
                  ) : (
                    "Listening…"
                  )}
                </span>
              </div>
            </div>

            <div className={cn("min-h-0 flex-1 space-y-3", showFinal ? "overflow-y-auto" : "overflow-hidden")}>
              <p className="t-eyebrow text-[10px]">Transcript</p>
              {shownLines.map((l) => (
                <TranscriptLine key={l.at} line={l} lang={scene.language} visitor={scene.visitor.name} />
              ))}
            </div>

            <div className="hidden shrink-0 border-t border-line-subtle pt-3 lg:block">
              <p className="t-eyebrow text-[10px]">Action log</p>
              <ul className="mt-2 space-y-1 font-mono text-[12px] leading-5 text-fg-2">
                {frame.log.slice(-4).map((row) => (
                  <li key={row.text} className="flex items-center gap-1.5" style={{ animation: "fade-in 240ms var(--ease-out)" }}>
                    {row.guard ? (
                      <span className="inline-flex items-center gap-1 rounded-md bg-warning-wash px-1.5 text-warning">
                        <Lock size={11} strokeWidth={2} /> {row.text}
                      </span>
                    ) : (
                      <>
                        <span className="truncate">→ {row.text}</span>
                        {row.done && <Check size={12} strokeWidth={2.5} className="shrink-0 text-positive" />}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Caption strip (mobile) */}
      <div className="mt-3 flex min-h-[72px] items-start gap-3 rounded-2xl border border-line-subtle bg-surface p-3 md:hidden" aria-hidden="true">
        <span className="live-orb size-9 shrink-0" data-active={frame.liyvio === "speaking" ? "true" : undefined}>
          <i />
          <i />
          <i />
          <i />
        </span>
        {current ? (
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-fg-3">{current.who === "visitor" ? scene.visitor.name : "Liyvio"}</p>
            <p lang={scene.language} dir={scene.language === "en" ? "ltr" : "rtl"} className={cn("text-[15px] leading-6 text-fg", scene.language !== "en" && "font-arabic")}>
              {current.text}
            </p>
            {current.en && <p className="mt-0.5 truncate text-[12px] text-fg-3">{current.en}</p>}
          </div>
        ) : (
          <p className="self-center text-sm text-fg-3">Connecting…</p>
        )}
      </div>

      {/* Outcome cards */}
      <div
        className="no-scrollbar relative z-10 -mx-[var(--gutter)] mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] pb-2 md:mx-auto md:-mt-10 md:grid md:max-w-[960px] md:grid-cols-3 md:overflow-visible md:px-6"
        aria-hidden="true"
      >
        {scene.outcomes.map((o, i) => (
          <OutcomeCard key={`${scene.id}-${i}`} outcome={o} visible={frame.outcomes} index={i} />
        ))}
      </div>
    </section>
  );
}

function TranscriptLine({ line, lang, visitor }: { line: Line; lang: string; visitor: string }) {
  const native = lang !== "en";
  return (
    <div style={{ animation: "rise-in 320ms var(--ease-out)" }}>
      <p className="flex items-center gap-2 text-[11px] text-fg-3">
        <span className="font-medium text-fg-2">{line.who === "visitor" ? visitor : "Liyvio"}</span>
        <span className="font-mono tabular-nums">{formatClock(Math.max(0, Math.floor(line.at - 0.8)))}</span>
      </p>
      <p lang={lang} dir={native ? "rtl" : "ltr"} className={cn("mt-0.5 text-[14px] leading-6 text-fg", native && "font-arabic text-[15px] leading-7")}>
        {line.text}
      </p>
      {line.en && <p className="text-[12px] leading-5 text-fg-3">{line.en}</p>}
    </div>
  );
}

function OutcomeCard({ outcome, visible, index }: { outcome: Outcome; visible: boolean; index: number }) {
  return (
    <div
      className={cn(
        "w-[260px] shrink-0 snap-start rounded-2xl border border-line-subtle bg-raised p-4 shadow-[var(--shadow-lg)] transition-[opacity,transform] duration-[420ms] md:w-auto",
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
      style={{ transitionDelay: visible ? `${index * 120}ms` : "0ms", transitionTimingFunction: "var(--ease-out)" }}
    >
      {outcome.kind === "score" && (
        <div className="flex items-center gap-3">
          <ScoreRing value={outcome.score} size={52} stroke={5} />
          <div className="min-w-0">
            <p className="text-[12px] text-fg-3">{outcome.title}</p>
            <p className="text-[14px] font-semibold text-fg">
              {outcome.score}/100 · {outcome.label}
            </p>
            {outcome.chips && <p className="mt-1 truncate text-[11px] text-fg-3">{outcome.chips.join(" · ")}</p>}
          </div>
        </div>
      )}
      {outcome.kind === "check" && (
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-positive-wash text-positive">
            <Check size={18} strokeWidth={2.5} />
          </span>
          <div>
            <p className="text-[14px] font-semibold text-fg">{outcome.title}</p>
            <p className="text-[12px] text-fg-3">{outcome.value}</p>
          </div>
        </div>
      )}
      {outcome.kind === "value" && (
        <div>
          <p className="text-[12px] text-fg-3">{outcome.title}</p>
          <p className="mt-1 font-display text-[28px] font-semibold leading-8 tabular-nums tracking-[-0.02em] text-fg">{outcome.value}</p>
        </div>
      )}
      {outcome.kind === "insight" && (
        <div>
          <p className="t-eyebrow text-[10px]">Insight</p>
          <p className="mt-1.5 text-[13px] leading-5 text-fg">{outcome.text}</p>
        </div>
      )}
    </div>
  );
}
