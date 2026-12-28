import React, { useState } from 'react'

function Btnwork() {
  const [show, setShow] = useState(false)

  return (
    <div className="p-5 flex flex-wrap items-center gap-3 text-slate-900 dark:text-white">
      <h1 className="font-semibold">Password</h1>

      <input
        type={show ? 'text' : 'password'}
        placeholder="Enter Password"
        className="bg-white dark:bg-black/40 border border-slate-300 dark:border-white/25 text-slate-900 dark:text-white placeholder:text-slate-400 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-white/50"
      />

      <button
        onClick={() => setShow(!show)}
        className="bg-slate-900 hover:bg-slate-700 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-black rounded-xl px-5 py-2 font-semibold transition cursor-pointer"
      >
        {show ? 'Hide' : 'Show'}
      </button>
    </div>
  )
}

export default Btnwork
