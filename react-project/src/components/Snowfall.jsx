import React from 'react'

// Neutral starlight dust (no pink/rose colors)
const FLAKES = Array.from({ length: 36 }, (_, i) => {
  const left = ((i * 37.3 + (i % 5) * 11) % 98) + 1
  const size = 2 + (i % 5) * 1.1
  const duration = 12 + (i % 7) * 2.4
  const delay = -((i * 1.9) % 18)
  const drift = i % 2 === 0 ? 28 : -28
  const opacity = 0.35 + (i % 4) * 0.14

  return {
    id: i,
    left: `${left}%`,
    size: `${size}px`,
    duration: `${duration}s`,
    delay: `${delay}s`,
    drift: `${drift}px`,
    opacity,
  }
})

const Snowfall = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {FLAKES.map((f) => (
        <span
          key={f.id}
          className="snowflake absolute -top-8 rounded-full bg-slate-400/70 dark:bg-white shadow-[0_0_8px_rgba(255,255,255,0.85)]"
          style={{
            left: f.left,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            '--snow-drift': f.drift,
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
        />
      ))}
    </div>
  )
}

export default Snowfall
