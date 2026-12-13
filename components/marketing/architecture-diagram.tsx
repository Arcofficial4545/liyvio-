/**
 * "How it works" loop: Visitor ⇄ Voice → Brain → Hands → Live browser → Eyes → Visitor,
 * with the knowledge base feeding the Brain and the CRM fed after each session.
 * Solid 6px dots travel the edges with SMIL animateMotion; they are hidden under reduced motion.
 */
type Node = { id: string; x: number; y: number; title: string; sub: string; emphasis?: boolean };

const W = 150;
const H = 64;

const nodes: Node[] = [
  { id: "visitor", x: 90, y: 215, title: "Visitor", sub: "speaks, watches" },
  { id: "voice", x: 290, y: 70, title: "Voice", sub: "listens and speaks" },
  { id: "brain", x: 500, y: 70, title: "Brain", sub: "decides each step", emphasis: true },
  { id: "hands", x: 710, y: 70, title: "Hands", sub: "clicks and scrolls" },
  { id: "browser", x: 910, y: 215, title: "Live browser", sub: "your real site" },
  { id: "eyes", x: 710, y: 360, title: "Eyes", sub: "streams the screen" },
  { id: "kb", x: 500, y: 215, title: "Knowledge base", sub: "approved content" },
  { id: "crm", x: 710, y: 215, title: "CRM", sub: "gets the summary" },
];

const edges = [
  { id: "e-visitor-voice", d: "M90 183 V100 Q90 70 120 70 H215", both: true },
  { id: "e-voice-brain", d: "M365 70 H425" },
  { id: "e-brain-hands", d: "M575 70 H635" },
  { id: "e-hands-browser", d: "M785 70 H880 Q910 70 910 100 V183" },
  { id: "e-browser-eyes", d: "M910 247 V330 Q910 360 880 360 H785" },
  { id: "e-eyes-visitor", d: "M635 360 H120 Q90 360 90 330 V247" },
  { id: "e-kb-brain", d: "M500 183 V102" },
  { id: "e-kb-crm", d: "M575 215 H635", dashed: true },
];

export function ArchitectureDiagram() {
  return (
    <figure className="card card-flush overflow-hidden" data-reveal>
      <div className="no-scrollbar overflow-x-auto">
        <svg
          viewBox="0 0 1000 440"
          className="arch block h-auto w-full min-w-[760px]"
          role="img"
          aria-labelledby="arch-title arch-desc"
        >
          <title id="arch-title">How a Liyvio session works</title>
          <desc id="arch-desc">
            The visitor speaks to the voice layer. The brain decides what to say and which browser action to take, using
            your approved knowledge. The hands act on the live browser, and the eyes stream that screen back to the visitor. After the session, the CRM receives the summary and score.
          </desc>
          {edges.map((e) => (
            <path
              key={e.id}
              id={e.id}
              d={e.d}
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
              strokeDasharray={e.dashed ? "5 5" : undefined}
            />
          ))}
          {edges
            .filter((e) => !e.dashed)
            .map((e, i) => (
              <g key={`dot-${e.id}`} className="arch-dot">
                <circle r="3" fill="var(--brand)">
                  <animateMotion dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" rotate="auto">
                    <mpath href={`#${e.id}`} />
                  </animateMotion>
                </circle>
                {e.both && (
                  <circle r="3" fill="var(--brand)">
                    <animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                      <mpath href={`#${e.id}`} />
                    </animateMotion>
                  </circle>
                )}
              </g>
            ))}
          {nodes.map((n) => (
            <g key={n.id} transform={`translate(${n.x - W / 2} ${n.y - H / 2})`}>
              <rect
                width={W}
                height={H}
                rx="14"
                fill={n.emphasis ? "var(--action-subtle)" : "var(--bg-surface)"}
                stroke={n.emphasis ? "var(--brand)" : "var(--border)"}
                strokeWidth={n.emphasis ? 1.5 : 1}
              />
              <text x={W / 2} y="28" textAnchor="middle" className="arch-title">
                {n.title}
              </text>
              <text x={W / 2} y="47" textAnchor="middle" className="arch-sub">
                {n.sub}
              </text>
            </g>
          ))}
          <text x="605" y="205" textAnchor="middle" className="arch-sub">
            after
          </text>
          <text x="500" y="420" textAnchor="middle" className="arch-loop">
            Hear → Think → Act → Show → Speak · design target under 1.5s
          </text>
        </svg>
      </div>
    </figure>
  );
}
