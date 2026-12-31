import React, { useEffect, useState } from 'react'

const NameFetch = () => {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchNames = async () => {
    try {
      setLoading(true)
      setError('')
      const res = await fetch('https://dummyjson.com/users')
      const json = await res.json()
      setUsers(json.users || [])
    } catch (err) {
      setError('Failed to fetch names. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNames()
  }, [])

  const filtered = users.filter((u) =>
    `${u.firstName} ${u.lastName}`.toLowerCase().includes(search.trim().toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-indigo-100 p-6 sm:p-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 rounded-2xl border border-white/80 bg-white/80 p-6 shadow-md backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                Task 2 • Name Fetch
              </span>
              <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
                Fetched User Names
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Names fetched from dummyjson.com/users with search &amp; refresh
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
                {filtered.length} / {users.length}
              </span>
              <button
                type="button"
                onClick={fetchNames}
                className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-95"
              >
                Refresh
              </button>
            </div>
          </div>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter fetched names..."
            className="mt-5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
          />
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-sm"
              />
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-sm font-semibold text-rose-700">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/75 p-12 text-center text-sm font-semibold text-slate-500">
            No matching names found
          </div>
        )}

        {/* Name Cards */}
        {!loading && !error && filtered.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-sm font-bold text-white shadow-sm">
                  {user.firstName?.[0]}
                  {user.lastName?.[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-base font-bold text-slate-800">
                    {user.firstName} {user.lastName}
                  </h2>
                  <p className="truncate text-xs text-slate-500">@{user.username}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default NameFetch
