import React, { useEffect, useState } from 'react'

const Fetch = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fData = async () => {
    try {
      setLoading(true)
      setError('')
      const getdata = await fetch('https://dummyjson.com/users')
      const change = await getdata.json()
      console.log(change.users)
      setData(change.users || [])
    } catch (err) {
      setError('Failed to fetch users. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fData()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-indigo-100 p-6 sm:p-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/75 p-6 shadow-md backdrop-blur-md">
          <div>
            <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
              Task 2 • Fetch API
            </span>
            <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
              Users Directory
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Loaded from dummyjson.com/users using async/await &amp; useEffect
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
              {data.length} Users
            </span>
            <button
              onClick={fData}
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-95"
            >
              Refresh
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-sm"
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm font-semibold text-rose-700">
            {error}
          </div>
        )}

        {/* Empty State (fixed <P> -> <p>) */}
        {!loading && !error && data.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-12 text-center">
            <p className="text-base font-semibold text-slate-500">No datas found</p>
          </div>
        )}

        {/* Users Grid */}
        {!loading && !error && data.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((e) => (
              <div
                key={e.id}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-base font-bold text-white shadow-sm">
                  {e.firstName?.[0]}
                  {e.lastName?.[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-lg font-bold text-slate-800 group-hover:text-indigo-700">
                    {e.firstName} {e.lastName}
                  </h2>
                  <p className="truncate text-xs text-slate-500">{e.email}</p>
                  <span className="mt-2 inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                    Age: {e.age}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Fetch
