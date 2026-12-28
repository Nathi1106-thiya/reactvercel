import React, { useState } from 'react'

const Setintervel = () => {

    const [count, setCount] = useState(0)

    const handleClick = () => {

        setInterval(() => {
            setCount((p) => p + 1)
        }, 1000)

    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-10 rounded-2xl shadow-xl text-center w-80">

                <h1 className="text-2xl font-bold text-gray-700 mb-6">
                    SetInterval Counter
                </h1>

                <h1 className="text-6xl font-bold text-blue-600 mb-8">
                    {count}
                </h1>

                <button
                    onClick={handleClick}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-3 rounded-lg shadow-md transition duration-300"
                >
                    Add
                </button>

            </div>

        </div>
    )
}

export default Setintervel
