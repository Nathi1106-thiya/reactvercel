import React from 'react'

/**
 * Realistic miniature rotating Milky Way Spiral Galaxy (bright blue & white).
 * Pure GPU-accelerated SVG + CSS gradients — zero external images.
 * Designed to pop vividly on bright White Mode cards.
 */
const MiniMilkyWay = ({ className = 'w-14 h-14' }) => {
  return (
    <div
      className={`relative flex items-center justify-center select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* Soft luminous sapphire-cyan ambient aura */}
      <div
        className="absolute inset-[-14%] rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle, rgba(14,165,233,0.42) 0%, rgba(29,78,216,0.22) 48%, transparent 76%)',
        }}
      />

      {/* Tilted 3D galactic plane */}
      <div className="relative w-full h-full flex items-center justify-center -rotate-[24deg] scale-y-[0.58]">
        {/* Deep blue backing halo so white spiral arms pop brightly */}
        <div
          className="absolute w-[96%] h-[96%] rounded-full blur-[2px] opacity-90"
          style={{
            background:
              'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(56,189,248,0.88) 24%, rgba(29,78,216,0.72) 52%, rgba(30,58,138,0.38) 76%, transparent 96%)',
          }}
        />

        {/* Rotating SVG spiral arms + star clusters */}
        <svg
          viewBox="0 0 120 120"
          fill="none"
          className="relative w-[108%] h-[108%] animate-mw-spin drop-shadow-[0_0_6px_rgba(14,165,233,0.65)]"
        >
          <defs>
            <radialGradient id="mwCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="28%" stopColor="#e0f2fe" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="mwArm1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.88" />
              <stop offset="85%" stopColor="#1d4ed8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="mwArm2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#1e40af" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Outer dark-blue spiral spine */}
          <path
            d="M60 60 C72 48, 86 46, 98 54 C108 61, 108 78, 96 90"
            stroke="#1e3a8a"
            strokeWidth="9"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M60 60 C48 72, 34 74, 22 66 C12 59, 12 42, 24 30"
            stroke="#1e3a8a"
            strokeWidth="9"
            strokeLinecap="round"
            opacity="0.55"
          />

          {/* Main bright cyan-blue spiral arms */}
          <path
            d="M60 60 C70 46, 86 44, 98 55 C107 64, 106 80, 92 92"
            stroke="url(#mwArm1)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M60 60 C50 74, 34 76, 22 65 C13 56, 14 40, 28 28"
            stroke="url(#mwArm1)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* Secondary interlaced bright arms */}
          <path
            d="M60 60 C68 74, 72 88, 60 100 C48 110, 32 104, 24 90"
            stroke="url(#mwArm2)"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M60 60 C52 46, 48 32, 60 20 C72 10, 88 16, 96 30"
            stroke="url(#mwArm2)"
            strokeWidth="4.2"
            strokeLinecap="round"
          />

          {/* Fine white stardust filaments */}
          <path
            d="M60 60 C71 49, 83 48, 92 56"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.95"
          />
          <path
            d="M60 60 C49 71, 37 72, 28 64"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.95"
          />

          {/* Sparkle stars along the spiral arms */}
          <circle cx="80" cy="49" r="1.8" fill="#ffffff" />
          <circle cx="96" cy="60" r="1.4" fill="#e0f2fe" />
          <circle cx="94" cy="80" r="1.6" fill="#ffffff" />
          <circle cx="40" cy="71" r="1.8" fill="#ffffff" />
          <circle cx="24" cy="60" r="1.4" fill="#e0f2fe" />
          <circle cx="26" cy="40" r="1.6" fill="#ffffff" />
          <circle cx="65" cy="88" r="1.4" fill="#ffffff" />
          <circle cx="55" cy="32" r="1.4" fill="#ffffff" />
          <circle cx="82" cy="24" r="1.2" fill="#bae6fd" />
          <circle cx="38" cy="96" r="1.2" fill="#bae6fd" />
          <circle cx="76" cy="74" r="1.3" fill="#ffffff" />
          <circle cx="44" cy="46" r="1.3" fill="#ffffff" />

          {/* Radiant white-blue galactic bulge */}
          <circle cx="60" cy="60" r="21" fill="url(#mwCore)" />
          <circle cx="60" cy="60" r="7.5" fill="#ffffff" />
        </svg>
      </div>

      {/* Tiny crisp foreground star sparkle */}
      <span className="absolute top-1.5 right-1.5 text-[9px] text-sky-500 dark:text-white leading-none animate-pulse">
        ✦
      </span>
    </div>
  )
}

export default MiniMilkyWay
