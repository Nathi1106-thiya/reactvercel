import React from 'react'

// Easy to remove anytime: just delete <Snowfall /> from src/layouts/MainLayout.jsx
const FLAKES = Array.from({ length: 42 }, (_, i) => {
  const left = ((i * 37.3 + (i % 5) * 11) % 98) + 1
  const size = 5 + (i % 6) * 2.2
  const duration = 9 + (i % 7) * 2.4
  const delay = -((i * 1.9) % 18)
  const drift = i % 2 === 0 ? 34 : -34
  const opacity = 0.45 + (i % 4) * 0.14
  const isSymbol = i % 3 === 0

  return {
    id: i,
    left: `${left}%`,
    size: `${size}px`,
    duration: `${duration}s`,
    delay: `${delay}s`,
    drift: `${drift}px`,
    opacity,
    isSymbol,
    isBlush: i % 4 === 1,
    blur: i % 7 === 0 ? 'blur-[1px]' : '',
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
          className={`snowflake absolute -top-8 select-none leading-none ${f.blur} ${
            f.isSymbol
              ? f.isBlush
                ? 'text-pink-200/90 drop-shadow-[0_0_6px_rgba(255,255,255,0.95)]'
                : 'text-white drop-shadow-[0_0_6px_rgba(255,228,238,0.95)]'
              : f.isBlush
                ? 'rounded-full bg-pink-100/90 shadow-[0_0_8px_rgba(255,255,255,0.9)]'
                : 'rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.95)]'
          }`}
          style={{
            left: f.left,
            width: f.isSymbol ? 'auto' : f.size,
            height: f.isSymbol ? 'auto' : f.size,
            fontSize: f.isSymbol ? `${parseFloat(f.size) + 6}px` : undefined,
            opacity: f.opacity,
            '--snow-drift': f.drift,
            animationDuration: f.duration,
            animationDelay: f.delay,
          }}
        >
          {f.isSymbol ? '❄' : null}
        </span>
      ))}
    </div>
  )
}

export default Snowfall
