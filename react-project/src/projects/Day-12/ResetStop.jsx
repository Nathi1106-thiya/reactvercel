import React, { useEffect, useRef, useState } from 'react'

const ResetStop = () => {
  const [count, setCount] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const timerRef = useRef(null)

  const handleStart = () => {
    if (isRunning) return
    setIsRunning(true)
    timerRef.current = setInterval(() => {
      setCount((p) => p + 1)
    }, 1000)
  }

  const handleStop = () => {
    clearInterval(timerRef.current)
    timerRef.current = null
    setIsRunning(false)
  }

  const handleReset = () => {
    handleStop()
    setCount(0)
  }

  useEffect(() => {
    return () => clearInterval(timerRef.current)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-slate-50 to-purple-100 p-6">
      <div className="w-full max-w-sm rounded-3xl border border-white/80 bg-white/85 p-8 text-center shadow-2xl backdrop-blur-md">
        <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          Task 3 • Reset &amp; Stop
        </span>

        <h1 className="mt-4 text-2xl font-bold text-slate-800">
          Stopwatch Control
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Start, pause, and reset cleanly using useRef
        </p>

        <div className="my-7 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-purple-50 p-7">
          <div className="text-6xl font-extrabold tracking-tight text-indigo-600 tabular-nums">
            {String(count).padStart(2, '0')}
          </div>
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <span
              className={`h-2 w-2 rounded-full ${
                isRunning ? 'animate-pulse bg-emerald-500' : 'bg-slate-300'
              }`}
            />
            {isRunning ? 'Running...' : 'Paused'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <button
            onClick={handleStart}
            disabled={isRunning}
            className="rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Start
          </button>
          <button
            onClick={handleStop}
            disabled={!isRunning}
            className="rounded-xl bg-amber-500 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Stop
          </button>
          <button
            onClick={handleReset}
            className="rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 active:scale-95"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResetStop
