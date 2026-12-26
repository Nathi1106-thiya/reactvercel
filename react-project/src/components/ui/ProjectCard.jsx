import React from 'react'
import { Link } from 'react-router-dom'
import { FolderKanban } from 'lucide-react'
import MiniBlackHole from './MiniBlackHole'
import MiniMilkyWay from './MiniMilkyWay'

const ProjectCard = ({ label, title, to, icon: Icon = FolderKanban, index = 0 }) => {
  return (
    <Link
      to={to}
      style={{ animationDelay: `${index * 45}ms` }}
      className="animate-fade-in-up group relative flex flex-col items-center justify-center text-center rounded-3xl px-8 py-14 overflow-hidden
        transform-gpu transition-transform duration-200 ease-out hover:-translate-y-2 hover:scale-[1.025]
        bg-white/18 backdrop-blur-[6px] border border-white/65
        shadow-[0_14px_34px_-12px_rgba(29,78,216,0.16),0_1px_0_rgba(255,255,255,0.85)_inset,0_-1px_0_rgba(148,197,255,0.28)_inset]
        hover:bg-white/30 hover:border-sky-400/80
        hover:shadow-[0_24px_46px_-12px_rgba(14,165,233,0.3),0_0_22px_rgba(186,230,253,0.4),0_1px_0_rgba(255,255,255,0.95)_inset]
        dark:bg-black/22 dark:backdrop-blur-[6px] dark:border-white/20
        dark:shadow-[0_16px_38px_-12px_rgba(0,0,0,0.65),0_1px_0_rgba(255,250,232,0.22)_inset,0_-1px_0_rgba(251,191,36,0.1)_inset]
        dark:hover:bg-black/38 dark:hover:border-amber-200/50
        dark:hover:shadow-[0_26px_52px_-12px_rgba(0,0,0,0.88),0_0_26px_rgba(245,158,11,0.22),0_1px_0_rgba(255,250,232,0.32)_inset]"
    >
      {/* Top glossy crystal-glass highlight */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 via-white/8 to-transparent dark:from-white/[0.1] dark:via-white/[0.02] dark:to-transparent"
        aria-hidden="true"
      />

      {/* Diagonal starlight shimmer sweep on hover */}
      <span className="card-shimmer absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* Rotating Mini Milky Way Galaxy (White Mode) & Mini Black Hole (Dark Mode) */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 transition-transform duration-300 group-hover:scale-110">
        <div className="block dark:hidden">
          <MiniMilkyWay className="w-14 h-14" />
        </div>
        <div className="hidden dark:block">
          <MiniBlackHole className="w-14 h-14" />
        </div>
      </div>

      {/* Subtle glass orbital ring etched in bottom-right */}
      <span
        className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full border border-sky-400/30 dark:border-amber-200/16 group-hover:scale-115 group-hover:border-sky-500/50 dark:group-hover:border-amber-300/34 transition-transform duration-500"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -bottom-10 -right-10 w-32 h-32 rounded-full border border-dashed border-blue-400/30 dark:border-amber-100/12 group-hover:rotate-45 transition-transform duration-700"
        aria-hidden="true"
      />

      {/* Ambient sparkle in top-right on hover */}
      <span
        className="pointer-events-none absolute top-4 right-5 text-sky-500/0 dark:text-amber-200/0 text-base group-hover:text-sky-600/90 dark:group-hover:text-amber-200/90 group-hover:rotate-45 group-hover:scale-125 transition-transform duration-300"
        aria-hidden="true"
      >
        ✦
      </span>

      {/* Floating glass icon badge */}
      <div
        className="relative w-16 h-16 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-200
          bg-white/40 backdrop-blur-sm border border-white/75 text-blue-950 shadow-[0_8px_20px_-6px_rgba(14,165,233,0.22)]
          group-hover:bg-gradient-to-br group-hover:from-blue-700 group-hover:to-sky-500 group-hover:text-white group-hover:border-sky-300 group-hover:scale-110 group-hover:rotate-6
          dark:bg-white/[0.1] dark:border-amber-100/25 dark:text-amber-50 dark:shadow-[0_8px_22px_-6px_rgba(0,0,0,0.65)]
          dark:group-hover:from-amber-100 dark:group-hover:to-amber-200 dark:group-hover:text-slate-950 dark:group-hover:border-amber-200"
      >
        <Icon className="w-7 h-7" />
      </div>

      {/* Day pill badge */}
      <span
        className="relative text-[11px] font-extrabold uppercase tracking-[0.26em] px-4 py-1.5 rounded-full mb-3
          bg-white/50 text-blue-950 border border-white/80 shadow-sm
          group-hover:bg-blue-700 group-hover:text-white group-hover:border-blue-700
          dark:bg-black/45 dark:text-amber-100 dark:border-amber-100/28
          dark:group-hover:bg-amber-100 dark:group-hover:text-slate-950 dark:group-hover:border-amber-100"
      >
        {label}
      </span>

      {/* Project title */}
      <h2
        className="relative font-display text-2xl font-bold
          text-slate-950 drop-shadow-[0_1px_10px_rgba(255,255,255,0.85)] group-hover:text-blue-950
          dark:text-white dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] dark:group-hover:text-amber-50"
      >
        {title}
      </h2>
    </Link>
  )
}

export default ProjectCard
