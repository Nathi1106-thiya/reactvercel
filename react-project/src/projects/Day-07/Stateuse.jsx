import React, { useState } from 'react'

const Stateuse = () => {
  let [data, setData] = useState(10)

  const handleClick = () => {
    setData(data + 1)
  }

  const handleDecrement = () => {
    setData(data - 1)
  }

  const handlereset = () => {
    setData(0)
  }

  return (
    <div className="p-5 space-y-4">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white">{data}</h1>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleClick}
          className="bg-slate-900 hover:bg-slate-700 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-black px-5 py-2 rounded-xl font-semibold transition cursor-pointer"
        >
          Increment
        </button>
        <button
          onClick={handleDecrement}
          className="bg-slate-200 hover:bg-slate-300 dark:bg-white/15 dark:hover:bg-white/25 text-slate-900 dark:text-white px-5 py-2 rounded-xl font-semibold transition cursor-pointer"
        >
          Decrement
        </button>
        <button
          onClick={handlereset}
          className="bg-slate-600 hover:bg-slate-500 dark:bg-slate-700 dark:hover:bg-slate-600 text-white px-5 py-2 rounded-xl font-semibold transition cursor-pointer"
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default Stateuse
