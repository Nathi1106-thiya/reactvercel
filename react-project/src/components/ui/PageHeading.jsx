import React from 'react'

const PageHeading = ({ title, className = '' }) => {
  return (
    <div className={`text-center mb-12 sm:mb-16 animate-fade-in-up ${className}`}>
      <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-[#be185d] via-[#ec4899] to-[#f472b6] bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(255,255,255,0.9)]">
        {title}
      </h2>
      <div className="mx-auto mt-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-white via-[#ec4899] to-[#f472b6] shadow-[0_2px_12px_rgba(236,72,153,0.35)]" />
    </div>
  )
}

export default PageHeading
