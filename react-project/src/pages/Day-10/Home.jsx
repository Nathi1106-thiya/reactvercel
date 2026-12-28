import { Link } from 'react-router-dom'
import { UserPlus, LogIn, LayoutDashboard, Users, ShieldCheck } from 'lucide-react'

const safeParse = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const Home = () => {
  const registeredUsers = safeParse('UserDetails', [])
  const usersList = Array.isArray(registeredUsers) ? registeredUsers : []
  const activeUser = safeParse('isActive', null)

  return (
    <div className="mx-auto max-w-2xl space-y-6 py-4 text-center">
      <div className="rounded-2xl border border-white/80 bg-white/75 p-7 shadow-lg shadow-blue-900/5 backdrop-blur-md dark:border-white/15 dark:bg-white/5 dark:shadow-black/40 sm:p-10">
        <span className="inline-block rounded-full border border-sky-200 bg-sky-100/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-800 dark:border-amber-200/30 dark:bg-amber-200/10 dark:text-amber-100">
          localStorage Auth Flow
        </span>
        <h1 className="font-display mt-4 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          Welcome to Auth App
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Register an account, log in with your email and password, and view your saved session on
          the Dashboard — powered by browser localStorage.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/day-10/register"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-sky-500/25 transition hover:from-blue-800 hover:to-sky-600 active:scale-95 dark:from-amber-100 dark:to-amber-200 dark:text-slate-950 dark:hover:from-white dark:hover:to-amber-100 dark:shadow-[0_0_20px_rgba(251,191,36,0.2)]"
          >
            <UserPlus className="h-4 w-4" />
            <span>Create Account (Register)</span>
          </Link>

          <Link
            to="/day-10/login"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 active:scale-95 dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
          >
            <LogIn className="h-4 w-4" />
            <span>Sign In (Login)</span>
          </Link>

          {activeUser && (
            <Link
              to="/day-10/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>Go to Dashboard</span>
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/80 bg-white/75 p-5 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/5">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Users className="h-4 w-4" />
            <span>Registered Users</span>
          </div>
          <p className="mt-2 text-3xl font-extrabold text-blue-700 dark:text-amber-100">
            {usersList.length}
          </p>
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/75 p-5 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/5">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-4 w-4" />
            <span>Session Status</span>
          </div>
          <p
            className={`mt-2 text-xl font-bold ${
              activeUser
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {activeUser ? `Logged in as ${activeUser.username}` : 'Not Logged In'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home
