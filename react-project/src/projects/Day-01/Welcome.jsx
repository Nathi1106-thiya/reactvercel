import React from 'react'
import MiniBlackHole from '../../components/MiniBlackHole'
import MiniMilkyWay from '../../components/MiniMilkyWay'

const Welcome = () => {
  return (
    <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-sky-900 dark:from-white/10 dark:via-white/10 dark:to-white/10 border-b border-sky-400/25 dark:border-amber-100/15 text-sky-50 dark:text-amber-50 py-2.5 px-4 flex items-center justify-center gap-3 font-semibold tracking-wide">
      <div className="block dark:hidden">
        <MiniMilkyWay className="w-9 h-9" />
      </div>
      <div className="hidden dark:block">
        <MiniBlackHole className="w-9 h-9" size="sm" />
      </div>
      <span>welcome to React</span>
    </div>
  )
}

export default Welcome
