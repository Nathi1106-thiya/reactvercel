import React, { useEffect, useState } from 'react'

const Duplicate = () => {
  const [data, setData] = useState([])
  const [store, setStore] = useState('')

  const dupli = async () => {
    try {
      const res = await fetch('https://dummyjson.com/products')
      const change = await res.json()
      setData(change.products)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    dupli()
  }, [])

  // Get unique categories
  const dup = [...new Set(data.map((e) => e.category))]

  // Handle search
  const Handlesearch = (e) => {
    setStore(e.target.value)
  }

  // Filter products
  const copy = store ? data.filter((e) => e.category === store) : data

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-indigo-100 p-6 sm:p-10">
      <div className="mx-auto max-w-6xl">
        {/* Header & Category Dropdown */}
        <div className="mb-8 rounded-2xl border border-white/80 bg-white/80 p-6 shadow-md backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                Task 2 • Unique Categories (Set)
              </span>
              <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
                Category Filter
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Duplicate categories removed with JavaScript <code>new Set()</code>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
                {copy.length} / {data.length} Items
              </span>

              <select
                value={store}
                onChange={Handlesearch}
                className="rounded-xl border border-violet-200 bg-white px-4 py-2.5 text-sm font-semibold capitalize text-slate-700 shadow-sm focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-100"
              >
                <option value="">All Categories</option>
                {dup.map((e, i) => (
                  <option value={e} key={i} className="capitalize">
                    {e}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Category Pills */}
          {dup.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setStore('')}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  store === ''
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                }`}
              >
                All
              </button>
              {dup.map((cat, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setStore(cat)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                    store === cat
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Products Grid */}
        {copy.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/75 p-12 text-center">
            <p className="text-base font-semibold text-slate-500">No products found</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copy.map((e) => (
              <div
                key={e.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg"
              >
                <div>
                  <span className="inline-block rounded-full bg-violet-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-violet-700">
                    {e.category}
                  </span>
                  <h2 className="mt-2.5 text-lg font-bold text-slate-800 group-hover:text-violet-700">
                    {e.title}
                  </h2>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs font-medium text-slate-400">#{e.id}</span>
                  <h2 className="text-lg font-extrabold text-emerald-600">${e.price}</h2>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Duplicate
