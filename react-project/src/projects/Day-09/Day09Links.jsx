import React from 'react'
import { NavLink } from 'react-router-dom'

const Day09Links = () => {
  const linkClass = ({ isActive }) =>
    `rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-blue-700 to-sky-500 text-white shadow-sm dark:from-amber-100 dark:to-amber-200 dark:text-slate-950'
        : 'text-slate-700 hover:bg-white/80 hover:text-blue-900 dark:text-slate-200 dark:hover:bg-white/15 dark:hover:text-white'
    }`

  return (
    <div className="flex flex-wrap items-center gap-2">
      <NavLink to="/day-09" end className={linkClass}>
        Task 1 (FormArr)
      </NavLink>
      <NavLink to="/day-09/task-2" className={linkClass}>
        Task 2 (Data)
      </NavLink>
      <NavLink to="/day-09/task-3" className={linkClass}>
        Task 3 (Employee Form)
      </NavLink>
    </div>
  )
}

export default Day09Links
