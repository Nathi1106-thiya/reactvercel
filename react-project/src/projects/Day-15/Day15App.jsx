import React from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import NameListing from './NameListing'
import NameFetch from './NameFetch'

const Day15App = () => {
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
            Day 15 — Tasks
          </h2>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Name Listing &amp; Name Fetch
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <NavLink to="/day-15" end className={linkClass}>
            Task 1 (Name Listing)
          </NavLink>
          <NavLink to="/day-15/task-2" className={linkClass}>
            Task 2 (Name Fetch)
          </NavLink>
        </div>
      </nav>

      <div className="text-slate-800">
        <Routes>
          <Route index element={<NameListing />} />
          <Route path="task-2" element={<NameFetch />} />
        </Routes>
      </div>
    </div>
  )
}

export default Day15App
