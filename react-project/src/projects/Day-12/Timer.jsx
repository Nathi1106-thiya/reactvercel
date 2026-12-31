
import { useState, useEffect } from 'react'

const Timer = () => {
    const [count, setCount] = useState(0)

    useEffect(() => {
        console.log("count:", count);
    }, [])

    const handleClick = () => {
        setInterval(() => {
            setCount((p) => p + 1)
        }, 2000)

    }

    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200">

                <div className="bg-white p-10 rounded-2xl shadow-2xl text-center w-80">

                    <h1 className="text-3xl font-bold text-gray-800 mb-6">
                        Timer App
                    </h1>

                    <div className="bg-indigo-50 rounded-xl p-8 mb-6">
                        <h1 className="text-6xl font-bold text-indigo-600">
                            {count}
                        </h1>
                        <p className="text-gray-500 mt-2">
                            Seconds Counter
                        </p>
                    </div>

                    <button
                        onClick={handleClick}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg shadow-md transition duration-300"
                    >
                        Start Timer
                    </button>

                </div>
            </div>
        </>
    )
}

export default Timer
