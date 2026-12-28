import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, LogOut, Eye, EyeOff } from 'lucide-react'

const readActiveUser = () => {
  try {
    const raw = localStorage.getItem('isActive')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const Dashboard = () => {
  const nav = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [showing, setShowing] = useState(readActiveUser)

  const handleLogout = () => {
    localStorage.removeItem('isActive')
    setShowing(null)
    nav('/day-10/login')
  }

  if (!showing) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-white/80 bg-white/85 p-8 text-center shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-white/5">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-200/15 dark:text-amber-200">
          <Lock className="h-6 w-6" />
        </div>
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Not Logged In
        </h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Please login or register first to view your Dashboard details.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/day-10/login"
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:from-indigo-700 hover:to-blue-700 dark:from-amber-100 dark:to-amber-200 dark:text-slate-950"
          >
            Go to Login
          </Link>
          <Link
            to="/day-10/register"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
          >
            Register
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="overflow-hidden rounded-2xl border border-white/80 bg-white/85 shadow-xl shadow-blue-900/5 backdrop-blur-md dark:border-white/15 dark:bg-white/5 dark:shadow-black/50">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-5 text-white dark:from-emerald-700 dark:to-teal-800">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-xl font-bold uppercase">
              {showing.username?.charAt(0) || 'U'}
            </div>
            <div>
              <h1 className="font-display text-xl font-bold">{showing.username}</h1>
              <p className="text-xs text-emerald-100">Active Session</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/30 active:scale-95"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>

        <div className="space-y-4 p-6">
          <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-white/15 dark:bg-black/35">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Username
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {showing.username}
            </h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-white/15 dark:bg-black/35">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Email Address
            </p>
            <p className="mt-1 break-all text-base font-semibold text-slate-900 dark:text-white">
              {showing.useremail}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-white/15 dark:bg-black/35">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Password
              </p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">
                {showPassword
                  ? showing.userpassword
                  : '•'.repeat(Math.max(showing.userpassword?.length || 6, 6))}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            >
              {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{showPassword ? 'Hide' : 'Show'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
