const COLORS = ['#ff4d4d', '#ffd54a', '#4dd2ff', '#7dff7d', '#ff8ad8']

export function Garland() {
  const bulbs = Array.from({ length: 11 }, (_, i) => i)
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-30 h-14"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
      aria-hidden
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[calc(env(safe-area-inset-top)+4.5rem)] bg-gradient-to-b from-background via-background/85 to-transparent" />
      <svg viewBox="0 0 400 56" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-14 w-full">
        <path d="M-5 6 Q50 36 100 8 T200 8 T300 8 T405 6" stroke="#0a1f17" strokeWidth="2.5" fill="none" />
      </svg>
      <div className="relative mx-auto h-full w-full">
        {bulbs.map((i) => {
          const x = (i + 0.5) * (100 / bulbs.length)
          const y = 14 + Math.sin(i * 1.4) * 8 + (i % 2) * 6
          const c = COLORS[i % COLORS.length]
          return (
            <span
              key={i}
              className="garland-bulb absolute block h-3.5 w-2.5 rounded-b-full rounded-t-[40%]"
              style={{
                left: `${x}%`,
                top: `calc(env(safe-area-inset-top) + ${y}px)`,
                background: c,
                color: c,
                animationDelay: `${(i % 5) * 0.35}s`,
              }}
            />
          )
        })}
      </div>
    </div>
  )
}
