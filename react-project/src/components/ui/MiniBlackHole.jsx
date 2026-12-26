import React from 'react'

/**
 * Photorealistic CSS/SVG miniature rotating Black Hole (Gargantua-style).
 * Pure GPU-accelerated gradients & differential spin — zero external images.
 * Adapts crisply to both Dark Mode and White Mode.
 */
const MiniBlackHole = ({ className = 'w-14 h-14', size = 'md', tilted = true }) => {
  const tiltClass = tilted ? '-rotate-[18deg]' : ''

  return (
    <div
      className={`relative flex items-center justify-center select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* 1. Ambient gravitational glow halo */}
      <div
        className="absolute inset-[-12%] rounded-full blur-md opacity-60 dark:opacity-80 group-hover:opacity-100 transition-opacity duration-500
          bg-[radial-gradient(circle,rgba(245,158,11,0.2)_0%,rgba(217,119,6,0.1)_45%,transparent_72%)]
          dark:bg-[radial-gradient(circle,rgba(251,191,36,0.48)_0%,rgba(234,88,12,0.28)_44%,rgba(124,45,18,0.1)_68%,transparent_82%)]"
      />

      {/* 2. Tilted system wrapper */}
      <div className={`relative w-full h-full flex items-center justify-center ${tiltClass}`}>
        {/* 2a. Gravitational lensed back halo (bent light arching over & under shadow) */}
        <div
          className="absolute w-[60%] h-[60%] rounded-full animate-bh-spin-slow
            opacity-95 shadow-[0_0_8px_rgba(245,158,11,0.35)]
            dark:shadow-[0_0_16px_rgba(251,191,36,0.75)]"
          style={{
            background:
              'conic-gradient(from 20deg, #fffbeb 0deg, #fbbf24 55deg, #ea580c 125deg, #9a3412 180deg, #f59e0b 245deg, #fef3c7 315deg, #fffbeb 360deg)',
          }}
        />
        {/* Inner lensed darkening mask so arch stays razor-thin */}
        <div className="absolute w-[50%] h-[50%] rounded-full bg-black shadow-[inset_0_0_6px_rgba(254,243,199,0.55)]" />

        {/* 2b. Back half of accretion disk (sits behind the event horizon upper hemisphere) */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden [clip-path:inset(0_0_50%_0)]">
          <div className="w-[100%] h-[34%] relative flex items-center justify-center">
            <div
              className="w-full h-full rounded-full animate-bh-spin-outer blur-[0.5px] opacity-90"
              style={{
                background:
                  'conic-gradient(from 0deg, rgba(254,243,199,0.95) 0deg, rgba(245,158,11,0.8) 60deg, rgba(180,83,9,0.45) 130deg, rgba(251,191,36,0.85) 200deg, rgba(124,45,18,0.5) 280deg, rgba(254,243,199,0.95) 360deg)',
              }}
            />
          </div>
        </div>

        {/* 2c. Event Horizon pure black singularity core */}
        <div
          className="relative z-10 w-[44%] h-[44%] rounded-full bg-black
            ring-[1.5px] ring-amber-200/80 dark:ring-amber-100/90
            shadow-[0_0_8px_rgba(0,0,0,0.95),0_0_14px_rgba(251,191,36,0.5),inset_0_0_6px_rgba(0,0,0,1)]
            dark:shadow-[0_0_10px_rgba(0,0,0,1),0_0_18px_rgba(253,224,71,0.72),inset_0_0_8px_rgba(0,0,0,1)]"
        >
          {/* Doppler beaming bright crescent on approaching side */}
          <div
            className="absolute inset-[-1px] rounded-full opacity-90"
            style={{
              background:
                'linear-gradient(110deg, rgba(255,255,255,0.85) 0%, rgba(251,191,36,0.35) 22%, transparent 48%)',
              mask: 'radial-gradient(circle, transparent 62%, black 66%)',
              WebkitMask: 'radial-gradient(circle, transparent 62%, black 66%)',
            }}
          />
        </div>

        {/* 2d. Front half of accretion disk crossing IN FRONT of the black hole shadow */}
        <div className="absolute inset-0 z-20 flex items-center justify-center overflow-hidden [clip-path:inset(50%_0_0_0)]">
          {/* Outer swirling dust belt */}
          <div className="w-[100%] h-[34%] relative flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full animate-bh-spin-outer blur-[0.6px] opacity-95"
              style={{
                background:
                  'conic-gradient(from 140deg, rgba(255,251,235,1) 0deg, rgba(251,191,36,0.92) 55deg, rgba(234,88,12,0.68) 125deg, rgba(124,45,18,0.35) 185deg, rgba(245,158,11,0.88) 250deg, rgba(254,243,199,0.98) 320deg, rgba(255,251,235,1) 360deg)',
                mask: 'radial-gradient(ellipse at center, transparent 38%, black 46%, black 88%, transparent 100%)',
                WebkitMask:
                  'radial-gradient(ellipse at center, transparent 38%, black 46%, black 88%, transparent 100%)',
              }}
            />
            {/* Inner hot fast-spinning plasma ring */}
            <div
              className="absolute w-[74%] h-[78%] rounded-full animate-bh-spin-fast"
              style={{
                background:
                  'conic-gradient(from 0deg, #ffffff 0deg, #fde68a 45deg, #f59e0b 110deg, rgba(234,88,12,0.4) 170deg, #fef08a 240deg, #ffffff 320deg, #ffffff 360deg)',
                mask: 'radial-gradient(ellipse at center, transparent 48%, black 58%, black 86%, transparent 100%)',
                WebkitMask:
                  'radial-gradient(ellipse at center, transparent 48%, black 58%, black 86%, transparent 100%)',
              }}
            />
          </div>
        </div>

        {/* 2e. Subtle Doppler flare crossing front-left photon ring */}
        <div
          className={`absolute z-30 left-[14%] top-[46%] rounded-full bg-amber-50 blur-[1.5px] opacity-90
            ${size === 'sm' ? 'w-1.5 h-1.5' : 'w-2.5 h-2'}
            shadow-[0_0_8px_rgba(255,251,235,0.95),0_0_16px_rgba(251,191,36,0.75)]`}
        />
      </div>
    </div>
  )
}

export default MiniBlackHole
