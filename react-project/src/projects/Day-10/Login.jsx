import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LockKeyhole } from 'lucide-react'

const Login = () => {
  const [datas, setDatas] = useState({ useremail: '', userpassword: '' })
  const [error, setError] = useState('')
  const nav = useNavigate()

  const HandleInput = (e) => {
    setError('')
    setDatas({ ...datas, [e.target.name]: e.target.value })
  }

  const HandleForm = (e) => {
    e.preventDefault()
    if (datas.useremail.trim() === '' || datas.userpassword.trim() === '') {
      setError('Please fill in all fields.')
      return
    }

    let details = []
    try {
      const parsed = JSON.parse(localStorage.getItem('UserDetails'))
      details = Array.isArray(parsed) ? parsed : []
    } catch {
      details = []
    }

    const finding = details.find(
      (u) =>
        u.useremail.toLowerCase() === datas.useremail.trim().toLowerCase() &&
        u.userpassword === datas.userpassword,
    )

    if (!finding) {
      setError('Invalid email or password. Please check or register first.')
      return
    }

    localStorage.setItem('isActive', JSON.stringify(finding))
    setDatas({ useremail: '', userpassword: '' })
    nav('/day-10/dashboard')
  }

  return (
    <div className="flex items-center justify-center py-4">
      <div className="w-full max-w-md rounded-2xl border border-white/80 bg-white/85 p-6 shadow-xl shadow-blue-900/5 backdrop-blur-md dark:border-white/15 dark:bg-white/5 dark:shadow-black/50 sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700 dark:bg-amber-200/15 dark:text-amber-100">
            <LockKeyhole className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
            Login
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Sign in with your registered email &amp; password
          </p>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={HandleForm} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Email Address
            </label>
            <input
              type="email"
              name="useremail"
              onChange={HandleInput}
              value={datas.useremail}
              placeholder="Enter The Email"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 dark:border-white/20 dark:bg-black/40 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-200/60 dark:focus:ring-amber-200/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-200">
              Password
            </label>
            <input
              type="password"
              name="userpassword"
              onChange={HandleInput}
              value={datas.userpassword}
              placeholder="Enter The Password"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 dark:border-white/20 dark:bg-black/40 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-200/60 dark:focus:ring-amber-200/20"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-3 text-sm font-bold text-white shadow-md shadow-indigo-500/25 transition hover:from-indigo-700 hover:to-blue-700 active:scale-[0.98] dark:from-amber-100 dark:to-amber-200 dark:text-slate-950 dark:hover:from-white dark:hover:to-amber-100"
          >
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
          Don&apos;t have an account?{' '}
          <Link
            to="/day-10/register"
            className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline dark:text-amber-200 dark:hover:text-amber-100"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login
