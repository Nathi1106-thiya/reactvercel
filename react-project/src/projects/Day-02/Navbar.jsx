import React from 'react'
import MiniBlackHole from '../../components/MiniBlackHole'
import MiniMilkyWay from '../../components/MiniMilkyWay'

const Navbar = () => {
  return (
    <>
      <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-sky-900 dark:from-white/10 dark:via-white/10 dark:to-white/10 border-b border-sky-400/25 dark:border-amber-100/15 text-white p-5 flex items-center text-center justify-between">
        <div className="flex items-center gap-2 bg-white/10 border border-white/20 text-sky-50 dark:text-amber-50 px-4 py-1.5 rounded-2xl font-semibold">
          <div className="block dark:hidden">
            <MiniMilkyWay className="w-8 h-8" />
          </div>
          <div className="hidden dark:block">
            <MiniBlackHole className="w-8 h-8" size="sm" />
          </div>
          <span>logo</span>
        </div>
        <div className="flex gap-5">
          <a href="" className="hover:text-sky-200 dark:hover:text-amber-200 transition">Home</a>
          <a href="" className="hover:text-sky-200 dark:hover:text-amber-200 transition">About</a>
          <a href="" className="hover:text-sky-200 dark:hover:text-amber-200 transition">Contact</a>
        </div>
      </div>
    </>
  )
}

export default Navbar
