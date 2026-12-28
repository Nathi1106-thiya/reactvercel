import React from 'react'
import { ShieldCheck } from 'lucide-react'
import Day10Links from '../../links/Day10Links'

const Navbar = () => {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-white/70 bg-white/55 px-5 py-4 backdrop-blur-md dark:border-white/15 dark:bg-black/40 sm:px-8">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-sky-500 text-white shadow-sm dark:from-amber-100 dark:to-amber-200 dark:text-slate-950">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-lg font-bold leading-tight text-slate-900 dark:text-white">
            Auth App
          </h2>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            localStorage Session
          </p>
        </div>
      </div>

      <Day10Links />
    </nav>
  )
}

export default Navbar
