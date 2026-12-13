"use client";

import Image from "next/image";
import { Check, Lock, Pause, Play } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LiveOrb } from "@/components/ui/live-pill";
import { cn } from "@/lib/utils";
import { scenes } from "./call";
import { languageNames, type Line, type Scene, type SceneId, type SiteFrame } from "./call/types";

/*
 * A live voice call on a customer's website, played as a living animation (not a video: no chapters,
 * no scrubber). Liyvio's call widget floats over the bottom of the site, the way the real widget sits on
 * a customer's page; what Liyvio does pops out beside the window, in the space to its right, as cards that
 * stack up as it works.
 * Scenes are plain data in ./call; this file plays any of them.
 *
 * It is a call, not a chat: there is no message list. Only the words being spoken show, as subtitles.
 *
 * Layout (container query on .call-demo, see globals.css): from 1100px the widget and the action cards
 * float over the window's edges; below that they stack under it. The window fills the width and fits
 * the screen height; the stage behind it widens (see fitStage), so it always fits on screen below the nav.
 *
 * How it works: a clock (seconds, 10 updates/s) drives a pure frameAt(scene, t). The cursor glides
 * between targets with a CSS transition, so motion stays smooth without per-frame React work.
 */

/*
 * The customer's site is drawn on a stage at least 800x520, then scaled to the window. The window fills the
 * width it is given and fits the screen height; the stage widens to match (the site reflows) instead of the
 * window shrinking, so the demo never leaves wide empty bands beside it. CSS keeps the window within about
 * 1100x520 so the site does not stretch too far; the stage is never clipped vertically.
 */
const STAGE_H = 520;
const STAGE_MIN_W = 800;
const LIVE_AT = 0.6;
const TRAVEL = 0.7; // seconds, matches .call-cursor's transition
/** Where the cursor waits between moves, as a share of the stage size. */
const CURSOR_REST = { x: 0.52, y: 0.83 };

/** Fit a box of w x h CSS px: the stage's logical size and the scale that maps it onto the box. */
function fitStage(w: number, h: number) {
  if (!w) return { scale: 0, w: STAGE_MIN_W, h: STAGE_H };
  const width = Math.max(STAGE_MIN_W, (w * STAGE_H) / (h || 1));
  const scale = w / width;
  return { scale, w: width, h: Math.max(STAGE_H, h / scale) };
}

function frameAt(s: Scene, t: number) {
  const current = s.lines.find((l) => t >= l.at && t < l.end) ?? null;
  const move = s.moves.filter((m) => t >= m.at).pop();
  const click = s.moves.find((m) => m.click && t >= m.at + TRAVEL + 0.1 && t < m.at + TRAVEL + 0.6);
  const navigating = s.moves.some((m) => t >= m.at && t < m.at + TRAVEL + 0.4);
  const page = s.pages.filter((p) => t >= p.at).pop() ?? s.pages[0];
  const site: SiteFrame = {
    t,
    page: page.id,
    hl: s.highlights.find((h) => t >= h.from && t < h.to)?.target ?? null,
    on: (flag) => t >= (s.flags[flag] ?? Infinity),
  };
  return {
    site,
    live: t >= LIVE_AT,
    path: page.path,
    cursor: move?.target ?? null,
    clickKey: click ? click.at : null,
    /** The line being spoken, or the last one while nobody speaks. */
    line: current ?? s.lines.filter((l) => t >= l.at).pop() ?? null,
    current,
    status: !current && t < LIVE_AT ? "Connecting…" : current?.who === "agent" ? "Speaking" : navigating ? "Navigating" : "Listening",
    switched: t >= s.switchAt,
    detected: t >= s.switchAt && t < s.switchAt + 2.6,
    fading: t >= s.loop - 0.5,
  };
}
type Frame = ReturnType<typeof frameAt>;

/** Words revealed so far for the line being spoken, like live subtitles. */
function spoken(line: Line, t: number) {
  if (t >= line.end) return line.text;
  const words = line.text.split(" ");
  const p = (t - line.at) / (line.end - line.at);
  return words.slice(0, Math.max(1, Math.ceil(p * words.length))).join(" ");
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

function useLoopClock(loop: number, playing: boolean) {
  const [t, setT] = useState(0);
  const acc = useRef(0);
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // rAF timestamps can precede performance.now() at start; clamp so time never runs backwards.
      acc.current += Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      if (acc.current >= loop) acc.current = 0;
      const q = Math.floor(acc.current * 10) / 10;
      setT((prev) => (prev === q ? prev : q));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [loop, playing]);
  const seek = (s: number) => {
    acc.current = s;
    setT(s);
  };
  return [t, seek] as const;
}

/** Centre of a target in stage coordinates. offsetLeft/Top ignore transforms, so scaling doesn't skew it. */
function centerOf(el: HTMLElement, stage: HTMLElement) {
  let x = el.offsetWidth / 2;
  let y = el.offsetHeight / 2;
  let n: HTMLElement | null = el;
  while (n && n !== stage) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function CallDemo({ scene: id = "saas" }: { scene?: SceneId }) {
  const scene = scenes[id];
  const root = useRef<HTMLDivElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState(() => fitStage(0, 0));
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [assembled, setAssembled] = useState(false);
  const [t, seek] = useLoopClock(scene.loop, started && inView && pageVisible && !paused);
  const f = frameAt(scene, t);
  const { Site } = scene;

  // Start shortly after mount; reduced motion shows a still frame with a Play button instead.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(
      () => {
        if (reduced) {
          seek(scene.rest);
          setPaused(true);
        }
        setStarted(true);
      },
      reduced ? 0 : 600,
    );
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    const onVis = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // The call widget and action cards slide into place once the widget is half on screen (it sits at the
  // bottom of the demo, so tying this to the demo's own scroll progress would play it below the fold).
  // Coming back down from above the demo replays it; scrolling back up through it does not.
  useEffect(() => {
    const bar = root.current?.querySelector(".call-bar");
    if (!bar) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.5) setAssembled(true);
        else if (!e.isIntersecting && e.boundingClientRect.top > (e.rootBounds?.bottom ?? window.innerHeight)) setAssembled(false);
      },
      { threshold: [0, 0.5] },
    );
    io.observe(bar);
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const el = frameBox.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBox(fitStage(e.contentRect.width, e.contentRect.height)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The cursor is moved imperatively; its CSS transition does the gliding. Re-measured every tick,
  // so it stays on its target when the page reflows (a filtered grid, a banner appearing).
  useLayoutEffect(() => {
    const s = stage.current;
    const c = cursor.current;
    if (!s || !c) return;
    const el = f.cursor ? s.querySelector<HTMLElement>(`[data-target="${f.cursor}"]`) : null;
    const p = el ? centerOf(el, s) : { x: s.offsetWidth * CURSOR_REST.x, y: s.offsetHeight * CURSOR_REST.y };
    c.style.transform = `translate(${p.x - 3}px, ${p.y - 2}px)`;
  }, [f.cursor, t, box]);

  const toggle = () => {
    if (paused && t >= scene.loop - 0.6) seek(0);
    setPaused((p) => !p);
  };

  return (
    <div ref={root} lang="en" dir="ltr" className="call-demo" role="group" aria-label={`Demo: a live voice call on ${scene.domain}`}>
      <div className="call-window" data-fading={f.fading || undefined} data-in={assembled || undefined}>
        <span className="call-glow" aria-hidden="true" />
        <div className="call-shell">
          {/* Browser bar: address, language of the call, live call timer */}
          <div className="call-chrome">
            <span className="call-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="call-url">
              <Lock size={11} strokeWidth={2} aria-hidden="true" />
              <span className="truncate">
                {scene.domain}
                {f.path === "/" ? "" : f.path}
              </span>
            </span>
            <span className="call-chrome-end">
              <LangSwitch scene={scene} switched={f.switched} />
              <span className="call-timer">
                {f.live ? (
                  <>
                    <span className="live-dot live-dot-sm" aria-hidden="true" />
                    <span className="t-mono">{fmt(t - LIVE_AT)}</span>
                  </>
                ) : (
                  <span>Calling…</span>
                )}
              </span>
              {/* Shown only on keyboard focus: looping motion must be pausable, but a visible button reads as a video. */}
              <button type="button" onClick={toggle} className="call-pause" aria-label={paused ? "Play the demo" : "Pause the demo"}>
                {paused ? <Play size={12} strokeWidth={2.25} /> : <Pause size={12} strokeWidth={2.25} />}
              </button>
            </span>
          </div>

          {/* The customer's real website, in the site's own theme. */}
          <div ref={frameBox} className="call-stage call-fade">
            <div
              ref={stage}
              aria-hidden="true"
              className="absolute left-0 top-0 origin-top-left bg-canvas text-fg"
              style={{ width: box.w, height: box.h, transform: `scale(${box.scale || 1})`, visibility: box.scale ? "visible" : "hidden" }}
            >
              <Site f={f.site} />
              <div
                ref={cursor}
                className={cn("call-cursor", !f.live && "opacity-0")}
                style={{ transform: `translate(${STAGE_MIN_W * CURSOR_REST.x - 3}px, ${STAGE_H * CURSOR_REST.y - 2}px)` }}
              >
                {f.clickKey !== null && <span key={f.clickKey} className="call-ripple" style={{ left: 3, top: 2 }} />}
                <div className={cn("relative transition-transform duration-150", f.clickKey !== null && "scale-[0.86]")}>
                  <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
                    <path d="M2 2l17 8.2-7.4 1.9L8.1 19 2 2z" fill="var(--action)" stroke="var(--bg-canvas)" strokeWidth="1.6" strokeLinejoin="round" />
                  </svg>
                  <span className="absolute left-4 top-5 rounded-full bg-action px-2 py-0.5 text-[11px] font-semibold text-on-action">Liyvio</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <CallBar scene={scene} f={f} t={t} />
        <Activity scene={scene} t={t} />
      </div>
    </div>
  );
}

/* ---------- The call bar: Liyvio and the visitor on a call, with live subtitles ---------- */

function CallBar({ scene, f, t }: { scene: Scene; f: Frame; t: number }) {
  const who = f.current?.who ?? null;
  const line = f.line;
  const lang = line?.lang ?? "en";
  // The bar's top edge fills as the current line is spoken: mint for Liyvio, grey for the visitor.
  const progress = f.current ? clamp01((t - f.current.at) / (f.current.end - f.current.at)) : 0;
  const status = f.detected ? `${languageNames[scene.second].english} detected` : f.status;
  return (
    <div className="call-bar" data-who={who ?? undefined}>
      <span className="call-bar-ring" aria-hidden="true" />
      <span className="call-bar-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </span>

      <div className="call-party" data-on={who === "agent" || undefined}>
        <LiveOrb active={who === "agent"} className="call-party-orb" />
        <span className="min-w-0">
          <span className="call-party-name">Liyvio</span>
          <span key={status} className={cn("call-party-status", (who === "agent" || f.detected || f.status === "Navigating") && "is-active")}>
            {status}
          </span>
        </span>
      </div>

      <div className="call-sub call-fade">
        {line && (
          <div key={line.at} className="call-caption-in" data-who={line.who} data-done={!f.current || undefined}>
            <p lang={lang} dir={lang === "en" ? "ltr" : "rtl"} className={cn("call-sub-text", lang === "ur" && "call-urdu", lang === "ar" && "font-arabic")}>
              {spoken(line, t)}
            </p>
            {line.tr && <p className={cn("call-sub-tr", t >= line.end ? "opacity-100" : "opacity-0")}>{line.tr}</p>}
          </div>
        )}
      </div>

      <div className="call-party call-party-visitor" data-on={who === "caller" || undefined}>
        <span className="min-w-0 text-end">
          <span className="call-party-name">{scene.caller.name}</span>
          <span className="call-party-status">{who === "caller" ? "Speaking" : `Visitor · ${scene.caller.place}`}</span>
        </span>
        <span className="call-photo">
          <Image src={scene.caller.image} alt="" width={40} height={40} sizes="40px" className="size-full rounded-full object-cover" />
        </span>
      </div>
    </div>
  );
}

function LangSwitch({ scene, switched }: { scene: Scene; switched: boolean }) {
  const second = languageNames[scene.second];
  return (
    <span className="call-lang" data-switched={switched || undefined} aria-label={`Call language: ${switched ? second.english : "English"}`}>
      <span className="call-lang-thumb" aria-hidden="true" />
      <span aria-hidden="true">EN</span>
      <span aria-hidden="true" lang={scene.second} className="font-arabic">
        {second.native}
      </span>
    </span>
  );
}

/* ---------- What Liyvio did: cards that pop out beside the window and stack up ---------- */

function Activity({ scene, t }: { scene: Scene; t: number }) {
  // The newest five: four show beside the window, the fifth fades out as it is pushed off the top.
  // (Under 1100px only the newest shows; see globals.css.)
  const done = scene.actions.filter((a) => t >= a.at).slice(-5);
  return (
    <ol className="call-acts call-fade" aria-hidden="true">
      {done.map((a, i) => (
        <li key={a.at} className="call-act" data-k={done.length - 1 - i} data-positive={a.positive || undefined}>
          <span className="call-act-icon">
            <Check size={12} strokeWidth={2.75} />
          </span>
          <span className="min-w-0 flex-1 truncate">{a.text}</span>
        </li>
      ))}
    </ol>
  );
}
