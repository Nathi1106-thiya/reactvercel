import React from 'react'
import { NavLink } from 'react-router-dom'

const Day10Links = () => {
  const linkClass = ({ isActive }) =>
    `rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-blue-700 to-sky-500 text-white shadow-sm dark:from-amber-100 dark:to-amber-200 dark:text-slate-950'
        : 'text-slate-700 hover:bg-white/70 hover:text-blue-900 dark:text-slate-200 dark:hover:bg-white/15 dark:hover:text-white'
    }`

  return (
    <div className="flex flex-wrap items-center gap-2">
      <NavLink to="/day-10" end className={linkClass}>
        Home
      </NavLink>
      <NavLink to="/day-10/register" className={linkClass}>
        Register
      </NavLink>
      <NavLink to="/day-10/login" className={linkClass}>
        Login
      </NavLink>
      <NavLink to="/day-10/dashboard" className={linkClass}>
        Dashboard
      </NavLink>
    </div>
  )
}

export default Day10Links
