
import React, { useState } from 'react'

const FormArr = () => {
  const [myData, setMyData] = useState("")
  const [store, setMystore] = useState([])

  const handleChange = (e) => {
    setMyData(e.target.value)
  }

  const handleClick = () => {
    if (myData.trim() === "") return

    const copy = [...store, myData]
    setMystore(copy)
    setMyData("")
  }

  const handleedit = () => {
    setMystore((p) => [...p].map((e, i) => e))
  }

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex justify-center items-center p-5">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

          <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
            Form Array
          </h1>

          <p className="text-center text-gray-500 mb-6">
            Add your values to the list
          </p>

          <div className="flex gap-2 mb-5">

            <input
              onChange={handleChange}
              type="text"
              value={myData}
              placeholder="Enter your value..."
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />

            <button
              onClick={handleClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition"
            >
              Add
            </button>

          </div>

          <button
            onClick={handleedit}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition mb-5"
          >
            Edit
          </button>

          <div className="border-t pt-4">

            <h2 className="text-lg font-semibold text-gray-700 mb-3">
              Stored Values ({store.length})
            </h2>

            <ul className="space-y-2">

              {store.map((e, i) => (
                <li
                  key={i}
                  className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-700 font-medium"
                >
                  <span className="text-blue-600 mr-3">
                    {i + 1}.
                  </span>
                  {e}
                </li>
              ))}

            </ul>

            {store.length === 0 && (
              <p className="text-center text-gray-400 py-5">
                No values added yet!
              </p>
            )}

          </div>

        </div>

      </div>
    </>
  )
}

export default FormArr

