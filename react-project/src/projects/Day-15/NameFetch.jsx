import React, { useEffect, useState } from 'react'

const NameFetch = () => {
  const [datas, setDatas] = useState([])
  const [search, setSearch] = useState('')
  const [price, setPrice] = useState('')
  const [cat, setCate] = useState('')
  const [sorting, setSorting] = useState('')

  const value = async () => {
    try {
      const a = await fetch('https://dummyjson.com/products')
      const parse = await a.json()
      setDatas(parse.products || [])
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    value()
  }, [])

  let copy = [...datas]

  const handlechange = (e) => {
    setSearch(e.target.value)
  }

  if (search) {
    copy = copy.filter((e) =>
      e.title.toLowerCase().includes(search.toLowerCase())
    )
  }

  const handlePrice = (e) => {
    setPrice(e.target.value)
  }

  if (price === 'above1000') {
    copy = copy.filter((e) => e.price > 1000 && e.price < 2000)
  }

  if (price === 'above2000') {
    copy = copy.filter((e) => e.price > 2000)
  }

  if (price === 'below1000') {
    copy = copy.filter((e) => e.price < 1000)
  }

  if (price === 'below500') {
    copy = copy.filter((e) => e.price < 500)
  }

  const catgory = datas.map((e) => e.category)
  const dup = [...new Set(catgory)]

  const handleCate = (e) => {
    setCate(e.target.value)
  }

  if (cat) {
    copy = copy.filter((e) => e.category === cat)
  }

  const handleSort = (e) => {
    setSorting(e.target.value)
  }

  if (sorting === 'high') {
    copy = copy.sort((a, b) => a.price - b.price)
  }

  if (sorting === 'low') {
    copy = copy.sort((a, b) => b.price - a.price)
  }

  const hasActiveFilter = Boolean(search || price || cat || sorting)

  const handleReset = () => {
    setSearch('')
    setPrice('')
    setCate('')
    setSorting('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 p-6 sm:p-10">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-md">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <h1 className="text-sm font-bold uppercase tracking-wider text-slate-600">
              Search Product:
            </h1>
            <input
              type="text"
              value={search}
              placeholder="Search the product"
              onChange={handlechange}
              className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div className="flex items-center gap-2.5">
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600 transition hover:bg-rose-100"
              >
                Reset
              </button>
            )}
            <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
              {copy.length} / {datas.length} Items
            </span>
          </div>
        </div>

        {/* 3 Separate Filter Designs (Task 1, Task 2, Task 3) on Same Data */}
        <div className="grid gap-4 md:grid-cols-3">
          {/* Task 1: Price Filter */}
          <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/90 to-white p-4 shadow-sm transition hover:shadow-md">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                Task 1
              </span>
              <span className="text-xs font-semibold text-emerald-700">Price Range</span>
            </div>
            <label className="mb-1.5 block text-xs font-bold text-slate-600">
              Filter by Price
            </label>
            <select
              value={price}
              onChange={handlePrice}
              className="w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-100"
            >
              <option value="">All Prices</option>
              <option value="above1000">Above 1000 (1000 - 2000)</option>
              <option value="above2000">Above 2000</option>
              <option value="below1000">Below 1000</option>
              <option value="below500">Below 500</option>
            </select>
          </div>

          {/* Task 2: Sort Price */}
          <div className="rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50/90 to-white p-4 shadow-sm transition hover:shadow-md">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="rounded-full bg-sky-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                Task 2
              </span>
              <span className="text-xs font-semibold text-sky-700">Price Sort</span>
            </div>
            <label className="mb-1.5 block text-xs font-bold text-slate-600">
              Sort Order
            </label>
            <select
              value={sorting}
              onChange={handleSort}
              className="w-full rounded-xl border border-sky-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100"
            >
              <option value="">Default Order</option>
              <option value="high">Lowest To Highest</option>
              <option value="low">Highest To Lowest</option>
            </select>
          </div>

          {/* Task 3: Category Filter */}
          <div className="rounded-2xl border border-violet-200/80 bg-gradient-to-br from-violet-50/90 to-white p-4 shadow-sm transition hover:shadow-md">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="rounded-full bg-violet-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                Task 3
              </span>
              <span className="text-xs font-semibold text-violet-700">Category (Set)</span>
            </div>
            <label className="mb-1.5 block text-xs font-bold text-slate-600">
              Select Category
            </label>
            <select
              value={cat}
              onChange={handleCate}
              className="w-full rounded-xl border border-violet-200 bg-white px-3.5 py-2.5 text-sm font-semibold capitalize text-slate-700 shadow-2xs focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-100"
            >
              <option value="">All Categories</option>
              {dup.length === 0 ? (
                <option disabled value="">
                  No data
                </option>
              ) : (
                dup.map((e, i) => (
                  <option value={e} key={i} className="capitalize">
                    {e}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        {/* Styled Tailwind Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-md">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-gradient-to-r from-indigo-600 to-sky-600 text-xs font-bold uppercase tracking-wider text-white">
                <th className="px-5 py-3.5">ID</th>
                <th className="px-5 py-3.5">Title</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5 text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {copy.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-10 text-center text-sm font-semibold text-slate-400"
                  >
                    Data not found
                  </td>
                </tr>
              ) : (
                copy.map((e) => (
                  <tr
                    key={e.id}
                    className="transition-colors duration-150 odd:bg-white even:bg-slate-50/50 hover:bg-indigo-50/60"
                  >
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-bold text-slate-500">
                      #{e.id}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-slate-800">
                      {e.title}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="inline-block rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-semibold capitalize text-violet-700">
                        {e.category}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-bold text-emerald-600">
                      ${e.price}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default NameFetch
