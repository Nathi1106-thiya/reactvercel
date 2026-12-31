import React from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import Timer from './Timer'
import Fetch from './Fetch'
import ResetStop from './ResetStop'

const Day12App = () => {
  const linkClass = ({ isActive }) =>
    `rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-blue-700 to-sky-500 text-white shadow-sm dark:from-amber-100 dark:to-amber-200 dark:text-slate-950'
        : 'text-slate-700 hover:bg-white/80 hover:text-blue-900 dark:text-slate-200 dark:hover:bg-white/15 dark:hover:text-white'
    }`

  return (
    <div className="overflow-hidden">
      <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-white/70 bg-white/55 px-5 py-4 backdrop-blur-md dark:border-white/15 dark:bg-black/40 sm:px-8">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Day 12 — Tasks
          </h2>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Timer, Fetch API &amp; Reset/Stop
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <NavLink to="/day-12" end className={linkClass}>
            Task 1 (Timer)
          </NavLink>
          <NavLink to="/day-12/task-2" className={linkClass}>
            Task 2 (Fetch)
          </NavLink>
          <NavLink to="/day-12/task-3" className={linkClass}>
            Task 3 (Reset &amp; Stop)
          </NavLink>
        </div>
      </nav>

      <div className="text-slate-800">
        <Routes>
          <Route index element={<Timer />} />
          <Route path="task-2" element={<Fetch />} />
          <Route path="task-3" element={<ResetStop />} />
        </Routes>
      </div>
    </div>
  )
}

export default Day12App
