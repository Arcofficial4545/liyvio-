import { cn } from "@/lib/utils";

/**
 * Working wordmark: "liyvio" in Alpino 600, lowercase. The dot of the first "i" is the teal
 * live dot (dotless ı + positioned dot), which pulses once on load and on hover.
 * The final logo is drawn separately (see the image prompts, §5).
 */
export function Wordmark({ size = 22, className }: { size?: number; className?: string }) {
  return (
    <span className={cn("wordmark", className)} style={{ fontSize: size }} dir="ltr">
      <span className="sr-only">Liyvio</span>
      <span aria-hidden="true">
        l
        <span className="wordmark-i">
          ı<span className="wordmark-dot" />
        </span>
        yvio
      </span>
    </span>
  );
}

/** Icon-only mark (favicon / app icon draft): dark rounded square, teal dot, white cursor. */
export function IconMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0D0E10" />
      <circle cx="11" cy="11" r="5" fill="#12A28C" />
      <path d="M15 14 L15 25.9 L18.06 23.01 L20.1 27.43 L22.14 26.5 L20.19 22.25 L24.35 22.08 Z" fill="#FFFFFF" />
    </svg>
  );
}
