import React from 'react'
import Day08Links from '../../links/Day08Links'

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 dark:from-black/80 dark:via-slate-900/80 dark:to-black/80 border-b border-slate-700 dark:border-white/15 px-6 py-4 shadow-xl">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="text-white font-bold text-xl tracking-wider">React</div>

        <h1 className="text-xl md:text-2xl font-extrabold text-white italic tracking-wider">
          Rendering Methods
        </h1>

        <Day08Links />
      </div>
    </nav>
  )
}

export default Navbar
