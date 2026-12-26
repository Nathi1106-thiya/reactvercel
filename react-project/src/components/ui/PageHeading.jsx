import React from 'react'

const PageHeading = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`text-center mb-12 sm:mb-16 animate-fade-in-up ${className}`}>
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-950 via-blue-800 to-sky-600 dark:from-white dark:via-amber-100 dark:to-amber-300 bg-clip-text text-transparent drop-shadow-[0_2px_18px_rgba(255,255,255,0.85)] dark:drop-shadow-[0_0_26px_rgba(251,191,36,0.3)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 inline-block px-4 py-1 rounded-full text-xs sm:text-sm uppercase tracking-[0.28em] font-semibold text-blue-950/80 bg-white/55 backdrop-blur-sm border border-sky-200/70 dark:text-amber-50 dark:bg-black/40 dark:backdrop-blur-md dark:border-amber-100/15 dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-5 flex items-center justify-center gap-2">
        <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-sky-600/70 dark:to-amber-200/70" />
        <span className="text-xs text-sky-600 dark:text-amber-200 select-none">✦</span>
        <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-sky-600/70 dark:to-amber-200/70" />
      </div>
    </div>
  )
}

export default PageHeading
