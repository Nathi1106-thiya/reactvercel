import React from 'react'
import { Link } from 'react-router-dom'
import { dayNavItems } from './AppLinks'

const HomeLinks = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 lg:gap-11">
      {dayNavItems.map((item, idx) => {
        const Icon = item.icon

        return (
          <Link
            key={item.id}
            to={item.path}
            style={{ animationDelay: `${idx * 65}ms` }}
            className="animate-fade-in-up group relative flex flex-col items-center justify-center text-center border-0 rounded-3xl px-8 py-14 bg-gradient-to-br from-[#ffe0ef] via-[#ffb5d8] to-[#f472b6] shadow-[0_18px_36px_-8px_rgba(236,72,153,0.45),0_8px_18px_-4px_rgba(255,255,255,0.75)_inset,0_6px_14px_-4px_rgba(219,39,119,0.2)] hover:shadow-[0_30px_56px_-10px_rgba(236,72,153,0.68),0_14px_28px_-6px_rgba(190,24,93,0.34),0_0_28px_rgba(255,255,255,0.7)] hover:-translate-y-3 hover:scale-[1.04] transition-all duration-300 ease-out overflow-hidden"
          >
            {/* Diagonal frosty shimmer sweep on hover */}
            <span className="card-shimmer absolute inset-0 pointer-events-none" aria-hidden="true" />

            {/* Ambient frosty light orbs inside card */}
            <span
              className="pointer-events-none absolute -bottom-10 w-52 h-52 rounded-full bg-white/45 blur-2xl group-hover:scale-125 group-hover:bg-white/70 transition-all duration-500"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -top-12 -left-10 w-36 h-36 rounded-full bg-white/40 blur-2xl group-hover:scale-150 transition-transform duration-700"
              aria-hidden="true"
            />

            {/* Tiny twinkling frost sparkles on hover */}
            <span
              className="pointer-events-none absolute top-4 right-5 text-white/0 text-lg group-hover:text-white/85 group-hover:rotate-45 group-hover:scale-125 transition-all duration-500"
              aria-hidden="true"
            >
              ✦
            </span>
            <span
              className="pointer-events-none absolute bottom-5 left-5 text-white/0 text-sm group-hover:text-white/75 group-hover:-rotate-45 group-hover:scale-125 transition-all duration-500 delay-75"
              aria-hidden="true"
            >
              ❄
            </span>

            {/* Floating glass icon */}
            <div className="relative w-16 h-16 rounded-2xl bg-white/80 backdrop-blur-sm text-[#be185d] flex items-center justify-center mb-5 shadow-[0_8px_20px_-6px_rgba(190,24,93,0.3)] group-hover:bg-[#db2777] group-hover:text-white group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-[0_14px_26px_-6px_rgba(219,39,119,0.6)] transition-all duration-300">
              <Icon className="w-7 h-7" />
            </div>

            {/* Day pill badge */}
            <span className="relative text-[11px] font-extrabold uppercase tracking-[0.26em] px-4 py-1.5 rounded-full mb-3 bg-white/75 text-[#9d174d] shadow-sm group-hover:bg-white group-hover:scale-105 transition-all duration-300">
              {item.label}
            </span>

            {/* Project title */}
            <h2 className="relative font-display text-2xl font-bold text-[#6d1038] drop-shadow-sm group-hover:tracking-wide group-hover:text-[#4a0424] transition-all duration-300">
              {item.project}
            </h2>
          </Link>
        )
      })}
    </div>
  )
}

export default HomeLinks
