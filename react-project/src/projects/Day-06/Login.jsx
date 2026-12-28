import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const nav = useNavigate()

  const handleclick = () => {
    nav('/day-06/Register')
  }

  return (
    <div className="min-h-[calc(100vh-14rem)] bg-slate-100/60 dark:bg-black/30 flex justify-center items-center p-4">
      <div className="bg-white/95 dark:bg-white/5 border border-slate-200 dark:border-white/15 p-8 rounded-2xl shadow-xl w-full max-w-sm backdrop-blur-md">
        <h1 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">
          Student Details
        </h1>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter the name"
            className="bg-white dark:bg-black/40 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white placeholder:text-slate-400 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-white/50"
          />

          <input
            type="text"
            placeholder="Enter the UID"
            className="bg-white dark:bg-black/40 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white placeholder:text-slate-400 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-white/50"
          />

          <input
            type="email"
            placeholder="Enter the email"
            className="bg-white dark:bg-black/40 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white placeholder:text-slate-400 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-white/50"
          />

          <button
            className="bg-slate-900 hover:bg-slate-700 text-white dark:bg-white dark:hover:bg-slate-200 dark:text-black py-3 rounded-lg font-semibold transition cursor-pointer"
            onClick={handleclick}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
