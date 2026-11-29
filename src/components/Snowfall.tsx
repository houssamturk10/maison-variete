const FLAKES = Array.from({ length: 30 }, (_, i) => {
  const r = (n: number) => ((Math.sin((i + 1) * n) + 1) / 2);
  return {
    left: `${Math.round(r(12.9898) * 100)}%`,
    size: 3 + Math.round(r(78.233) * 4),
    opacity: 0.75 + r(37.719) * 0.25,
    duration: 9 + r(4.123) * 9,
    delay: -r(93.989) * 18,
    drift: Math.round((r(23.14) - 0.5) * 24),
  };
});

export function Snowfall() {
  return (
    <div aria-hidden className="snowfall pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            ["--drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
