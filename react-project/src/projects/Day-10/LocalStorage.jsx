import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'

const LocalStorage = () => {
  const [datas, setDatas] = useState({
    username: '',
    useremail: '',
    userpassword: '',
  })
  const [error, setError] = useState('')
  const nav = useNavigate()

  const HandleInput = (e) => {
    setError('')
    setDatas({ ...datas, [e.target.name]: e.target.value })
  }

  const HandleForm = (e) => {
    e.preventDefault()
    if (
      datas.username.trim() === '' ||
      datas.useremail.trim() === '' ||
      datas.userpassword.trim() === ''
    ) {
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

    const alreadyExists = details.some(
      (u) => u.useremail.toLowerCase() === datas.useremail.trim().toLowerCase(),
    )
    if (alreadyExists) {
      setError('This email is already registered. Please login instead.')
      return
    }

    const copy = {
      id: Date.now(),
      username: datas.username.trim(),
      useremail: datas.useremail.trim(),
      userpassword: datas.userpassword,
    }
    details.push(copy)
    localStorage.setItem('UserDetails', JSON.stringify(details))
    setDatas({ username: '', useremail: '', userpassword: '' })
    nav('/day-10/login')
  }

  return (
    <div className="flex items-center justify-center py-4">
      <div className="w-full max-w-md rounded-2xl border border-white/80 bg-white/85 p-6 shadow-xl shadow-blue-900/5 backdrop-blur-md dark:border-white/15 dark:bg-white/5 dark:shadow-black/50 sm:p-8">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-blue-700 dark:bg-amber-200/15 dark:text-amber-100">
            <UserPlus className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
            Register
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Save your account details in localStorage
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
              Full Name
            </label>
            <input
              type="text"
              name="username"
              onChange={HandleInput}
              value={datas.username}
              placeholder="Enter The Name"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-white/20 dark:bg-black/40 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-200/60 dark:focus:ring-amber-200/20"
            />
          </div>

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
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-white/20 dark:bg-black/40 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-200/60 dark:focus:ring-amber-200/20"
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
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100 dark:border-white/20 dark:bg-black/40 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-200/60 dark:focus:ring-amber-200/20"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-blue-700 to-sky-500 py-3 text-sm font-bold text-white shadow-md shadow-sky-500/25 transition hover:from-blue-800 hover:to-sky-600 active:scale-[0.98] dark:from-amber-100 dark:to-amber-200 dark:text-slate-950 dark:hover:from-white dark:hover:to-amber-100"
          >
            Register Account
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{' '}
          <Link
            to="/day-10/login"
            className="font-semibold text-blue-600 hover:text-blue-700 hover:underline dark:text-amber-200 dark:hover:text-amber-100"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default LocalStorage
