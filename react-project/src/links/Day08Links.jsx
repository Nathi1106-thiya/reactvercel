import React from 'react'
import { Link } from 'react-router-dom'

const Day08Links = () => (
  <div className="flex flex-wrap gap-3">
    <Link
      to="/day-08"
      className="bg-white/90 text-slate-900 dark:bg-white/15 dark:text-white dark:border dark:border-white/25 px-4 py-2 rounded-lg font-bold hover:bg-slate-200 dark:hover:bg-white/25 transition shadow-md"
    >
      Home
    </Link>

    <Link
      to="/day-08/arr"
      className="bg-slate-200 text-slate-900 dark:bg-white/15 dark:text-white dark:border dark:border-white/25 px-4 py-2 rounded-lg font-bold hover:bg-slate-300 dark:hover:bg-white/25 transition shadow-md"
    >
      Array
    </Link>

    <Link
      to="/day-08/obj"
      className="bg-slate-300 text-slate-900 dark:bg-white/15 dark:text-white dark:border dark:border-white/25 px-4 py-2 rounded-lg font-bold hover:bg-slate-400 dark:hover:bg-white/25 transition shadow-md"
    >
      Object
    </Link>

    <Link
      to="/day-08/arrobj"
      className="bg-white/90 text-slate-900 dark:bg-white/15 dark:text-white dark:border dark:border-white/25 px-4 py-2 rounded-lg font-bold hover:bg-slate-200 dark:hover:bg-white/25 transition shadow-md"
    >
      Arr of Obj
    </Link>
  </div>
)

export default Day08Links
