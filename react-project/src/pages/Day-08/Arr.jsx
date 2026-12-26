import React, { useState } from 'react'

const Arr = () => {
    const [arr, setArr] = useState([10, 20, 30])
    const [total, setTotal] = useState(0)

    const Handlearr = () => {
        const copy = [...arr, 40, 50, 60]
        setArr(copy)
    }

    const Handleupdate = () => {
        const copy = [...arr]
        const updatepandren = copy.map((e, i) => (i == 0 ? "50" : e))
        setArr(updatepandren)
    }

    const Handledelete = () => {
        const encopy = [...arr]
        const deleted = encopy.filter((e, i) => (i !== 2))
        setArr(deleted)
    }

    const handletotal = () => {
        const copy = [...arr]
        const newone = copy.length
        setTotal(newone)
    }

    return (
        <div className="min-h-[60vh] bg-slate-100/70 dark:bg-black/30 flex justify-center items-center p-6 transition-colors">

            <div className="bg-white/95 dark:bg-white/5 border border-slate-200 dark:border-white/15 w-full max-w-xl p-8 rounded-2xl shadow-xl backdrop-blur-md">

                <h1 className="text-3xl font-extrabold text-center text-slate-900 dark:text-white mb-2">
                    Array Operations
                </h1>

                <p className="text-center text-slate-500 dark:text-slate-400 mb-8">
                    Manage Your Array Easily
                </p>

                {/* Buttons */}
                <div className="grid grid-cols-2 gap-4 mb-8">

                    <button
                        onClick={Handlearr}
                        className="bg-slate-900 dark:bg-white text-white dark:text-black py-3 rounded-xl font-semibold hover:bg-slate-700 dark:hover:bg-slate-200 hover:scale-105 transition duration-300 shadow-md cursor-pointer"
                    >
                        + Add
                    </button>

                    <button
                        onClick={Handleupdate}
                        className="bg-slate-700 dark:bg-white/20 text-white py-3 rounded-xl font-semibold hover:bg-slate-600 dark:hover:bg-white/30 hover:scale-105 transition duration-300 shadow-md cursor-pointer"
                    >
                        Update
                    </button>

                    <button
                        onClick={Handledelete}
                        className="bg-slate-500 dark:bg-slate-700 text-white py-3 rounded-xl font-semibold hover:bg-slate-600 dark:hover:bg-slate-600 hover:scale-105 transition duration-300 shadow-md cursor-pointer"
                    >
                        Delete
                    </button>

                    <button
                        onClick={handletotal}
                        className="bg-slate-800 dark:bg-white/15 border border-transparent dark:border-white/25 text-white py-3 rounded-xl font-semibold hover:bg-slate-900 dark:hover:bg-white/25 hover:scale-105 transition duration-300 shadow-md cursor-pointer"
                    >
                        Total
                    </button>

                </div>

                {/* Array Display */}
                <div className="bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 p-5 rounded-xl">

                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 text-center">
                        Array Values
                    </h2>

                    <div className="flex flex-wrap justify-center gap-4">

                        {arr.map((e, i) => (
                            <div
                                key={i}
                                className="bg-gradient-to-br from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 text-white dark:text-black w-16 h-16 rounded-xl flex justify-center items-center shadow-lg hover:scale-110 transition duration-300"
                            >
                                <h1 className="text-xl font-bold">{e}</h1>
                            </div>
                        ))}

                    </div>

                </div>

                {/* Total Display */}
                <div className="mt-6 bg-slate-100 dark:bg-white/5 border border-slate-300 dark:border-white/15 p-5 rounded-xl text-center">

                    <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300">
                        Total Count
                    </h3>

                    <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
                        {total}
                    </h1>

                </div>

            </div>
        </div>
    )
}

export default Arr
