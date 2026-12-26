import React from 'react'

const DayContainer = ({ children, className = '' }) => {
  return (
    <div
      className={`animate-fade-in-up bg-white/90 backdrop-blur-md border border-pink-200/80 rounded-3xl shadow-xl shadow-pink-200/40 overflow-hidden ring-1 ring-white/80 ${className}`}
    >
      {children}
    </div>
  )
}

export default DayContainer
