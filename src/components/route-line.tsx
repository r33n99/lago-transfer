interface RouteLineProps {
  from: string;
  to: string;
  meta?: string;
  tone?: "light" | "dark";
}

/**
 * The itinerary motif used across the product: origin dot, dashed leg,
 * destination dot. Reads as a boarding-pass route strip.
 */
export function RouteLine({ from, to, meta, tone = "dark" }: RouteLineProps) {
  const text = tone === "dark" ? "text-ink" : "text-paper";
  const faded = tone === "dark" ? "text-ink/55" : "text-paper/60";
  const dash = tone === "dark" ? "border-ink/30" : "border-paper/40";
  const dot = tone === "dark" ? "bg-lago" : "bg-brass";

  return (
    <div className={`flex items-center gap-3 ${text}`}>
      <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} aria-hidden />
      <span className="min-w-0 truncate text-sm font-medium">{from}</span>
      <span className={`min-w-6 flex-1 border-t border-dashed ${dash}`} aria-hidden />
      {meta ? <span className={`shrink-0 text-xs ${faded}`}>{meta}</span> : null}
      <span className={`min-w-6 flex-1 border-t border-dashed ${dash}`} aria-hidden />
      <span className="min-w-0 truncate text-sm font-medium">{to}</span>
      <span className={`h-2 w-2 shrink-0 rounded-full border-2 ${tone === "dark" ? "border-lago" : "border-brass"}`} aria-hidden />
    </div>
  );
}
