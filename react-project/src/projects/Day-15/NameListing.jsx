import React, { useState } from 'react'

const INITIAL_NAMES = ['Arun', 'Priya', 'Karthik', 'Divya']

const NameListing = () => {
  const [name, setName] = useState('')
  const [names, setNames] = useState(INITIAL_NAMES)
  const [error, setError] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('Please enter a name')
      return
    }
    if (names.some((n) => n.toLowerCase() === trimmed.toLowerCase())) {
      setError(`"${trimmed}" is already in the list`)
      return
    }
    setNames((prev) => [...prev, trimmed])
    setName('')
    setError('')
  }

  const handleDelete = (index) => {
    setNames((prev) => prev.filter((_, i) => i !== index))
  }

  const handleClear = () => {
    setNames([])
    setError('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-100 p-6 sm:p-10">
      <div className="mx-auto max-w-2xl rounded-3xl border border-white/80 bg-white/85 p-7 shadow-xl backdrop-blur-md sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              Task 1 • Name Listing
            </span>
            <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
              Name Listing App
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Add, list, and remove names dynamically using useState
            </p>
          </div>

          <span className="rounded-xl bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700">
            {names.length} Names
          </span>
        </div>

        <form onSubmit={handleAdd} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setError('')
            }}
            placeholder="Enter a name..."
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-100"
          />
          <button
            type="submit"
            className="rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
          >
            Add Name
          </button>
        </form>

        {error && (
          <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600">
            {error}
          </p>
        )}

        <div className="mt-7">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Listed Names
            </span>
            {names.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="text-xs font-semibold text-rose-600 hover:underline"
              >
                Clear All
              </button>
            )}
          </div>

          {names.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-10 text-center text-sm font-medium text-slate-400">
              No names listed yet. Add a name above!
            </div>
          ) : (
            <ul className="space-y-2.5">
              {names.map((item, index) => (
                <li
                  key={`${item}-${index}`}
                  className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-2xs transition hover:border-emerald-200 hover:shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-xs font-bold text-white">
                      {item[0].toUpperCase()}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{item}</p>
                      <p className="text-[11px] text-slate-400">#{index + 1}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(index)}
                    className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default NameListing
