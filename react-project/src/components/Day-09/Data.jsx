import React, { useState } from 'react'

const Data = () => {
  const [data, setData] = useState({ userName: '', userAge: '', userEmail: '' })
  const [input, setinput] = useState([])
  const [edit, setEdit] = useState(null)

  const handletext = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
  }

  const handleclick = (e) => {
    e.preventDefault()
    const copy = { ...data }
    setinput((p) => [...p, copy])
    setData({ userName: '', userAge: '', userEmail: '' })
    alert('Data added successfully')
  }

  const handleEdit = (e, i) => {
    setData(e)
    setEdit(i)
  }

  const handleUpdate = () => {
    setinput((p) => [...p].map((e, i) => (i == edit ? data : e)))
    setData({ userName: '', userAge: '', userEmail: '' })
    setEdit(null)
  }

  const handleDelete = (index) => {
    setinput((p) => [...p].filter((e, i) => i !== index))
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="bg-white/90 dark:bg-white/5 border border-slate-300/80 dark:border-white/15 rounded-2xl p-6 shadow-sm backdrop-blur-md">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-4">
          User Details
        </h2>
        <form onSubmit={handleclick} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            onChange={handletext}
            value={data.userName}
            name="userName"
            placeholder="Enter the Name"
            className="bg-white dark:bg-black/40 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-white/50 transition"
          />
          <input
            type="text"
            onChange={handletext}
            value={data.userAge}
            name="userAge"
            placeholder="Enter the Age"
            className="bg-white dark:bg-black/40 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-white/50 transition"
          />
          <input
            type="email"
            onChange={handletext}
            value={data.userEmail}
            name="userEmail"
            placeholder="Enter the Email"
            className="bg-white dark:bg-black/40 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-slate-500 dark:focus:ring-white/50 transition"
          />

          <div className="sm:col-span-3">
            {edit == null ? (
              <input
                type="submit"
                value="Adding"
                className="w-full sm:w-auto cursor-pointer bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-200 dark:text-black font-semibold px-6 py-2.5 rounded-xl shadow-sm transition-all"
              />
            ) : (
              <button
                type="button"
                onClick={handleUpdate}
                className="w-full sm:w-auto cursor-pointer bg-slate-700 hover:bg-slate-600 text-white dark:bg-slate-200 dark:hover:bg-white dark:text-black font-semibold px-6 py-2.5 rounded-xl shadow-sm transition-all"
              >
                Update
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="space-y-3">
        {input.map((e, i) => (
          <div
            key={i}
            className="bg-white/90 dark:bg-white/5 border border-slate-300/80 dark:border-white/15 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:border-slate-400 dark:hover:border-white/35 transition"
          >
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{e.userName}</h2>
              <h2 className="text-sm text-slate-600 dark:text-slate-300">{e.userAge}</h2>
              <h2 className="text-sm text-slate-500 dark:text-slate-400">{e.userEmail}</h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleEdit(e, i)}
                className="bg-slate-200 hover:bg-slate-300 text-slate-900 dark:bg-white/15 dark:hover:bg-white/25 dark:text-white font-medium px-4 py-2 rounded-lg transition cursor-pointer"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(i)}
                className="bg-slate-900 hover:bg-slate-700 text-white dark:bg-slate-700 dark:hover:bg-slate-600 font-medium px-4 py-2 rounded-lg transition cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Data
