import React, { useEffect, useState } from 'react'

const SearchProcess = () => {
  const [data, setData] = useState([])
  const [search, setSearch] = useState('')

  const fetchData = async () => {
    try {
      const gdata = await fetch('https://dummyjson.com/products')
      const cdata = await gdata.json()
      console.log(cdata)

      setData(cdata.products)
    } catch (error) {
      alert(error)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleChange = (e) => {
    setSearch(e.target.value)
  }

  let copy = [...data]
  if (search) {
    copy = copy.filter((e) => e.title.toLowerCase().includes(search.toLowerCase()))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-100 p-6 sm:p-10">
      <div className="mx-auto max-w-6xl">
        {/* Header & Search */}
        <div className="mb-8 rounded-2xl border border-white/80 bg-white/80 p-6 shadow-md backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
                Task 1 • Search Filter
              </span>
              <h1 className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
                Product Search
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Live title filtering from dummyjson.com/products
              </p>
            </div>
            <span className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
              {copy.length} / {data.length} Items
            </span>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={search}
              placeholder="Search the name"
              onChange={handleChange}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-sky-100"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {copy.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/75 p-12 text-center">
            <p className="text-base font-semibold text-slate-500">
              No products found{search ? ` for "${search}"` : ''}
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copy.map((e) => (
              <div
                key={e.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg"
              >
                <div>
                  <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-sky-700">
                    {e.category}
                  </span>
                  <h2 className="mt-2.5 text-lg font-bold text-slate-800 group-hover:text-sky-700">
                    {e.title}
                  </h2>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-xs font-medium text-slate-400">#{e.id}</span>
                  <p className="text-lg font-extrabold text-emerald-600">${e.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchProcess
