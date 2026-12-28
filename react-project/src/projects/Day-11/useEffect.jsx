import React, { useState, useEffect } from 'react'

const UseEffectuse = () => {

    const [count, setCount] = useState(1)

    const handleClick = () => {
        setCount((p) => p * 10)
    }

    useEffect(() => {
        console.log("Count updated:", count)
    }, [count])

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-6 rounded-lg shadow-md text-center">

                <h1 className="text-xl font-semibold mb-4">
                    UseEffect Counter
                </h1>

                <h1 className="text-3xl font-bold text-blue-600 mb-4">
                    {count}
                </h1>

                <button
                    onClick={handleClick}
                    className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600"
                >
                    Multiply × 10
                </button>

            </div>

        </div>
    )
}

export default UseEffectuse
