import React from 'react'

const DayContainer = ({ children, className = '' }) => {
  return (
    <div
      className={`animate-fade-in-up rounded-3xl overflow-hidden backdrop-blur-md
        bg-white/55 border border-white/75 text-slate-900 shadow-[0_20px_48px_-14px_rgba(29,78,216,0.16),0_1px_0_rgba(255,255,255,0.85)_inset]
        dark:bg-black/45 dark:border-white/18 dark:text-amber-50 dark:shadow-[0_22px_56px_-12px_rgba(0,0,0,0.85),0_1px_0_rgba(255,250,232,0.14)_inset] ${className}`}
    >
      {children}
    </div>
  )
}

export default DayContainer
