import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Day09Links from '../../links/Day09Links'
import FormArr from '../../components/Day-09/FormArr'
import Data from '../../components/Day-09/Data'
import Task3 from '../../components/Day-09/Task3'

const Day09App = () => {
  return (
    <div className="overflow-hidden">
      <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-white/70 bg-white/55 px-5 py-4 backdrop-blur-md dark:border-white/15 dark:bg-black/40 sm:px-8">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Day 09 — Tasks
          </h2>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            FormArray &amp; Employee CRUD
          </p>
        </div>

        <Day09Links />
      </nav>

      <div className="text-slate-800">
        <Routes>
          <Route index element={<FormArr />} />
          <Route path="task-2" element={<Data />} />
          <Route path="task-3" element={<Task3 />} />
        </Routes>
      </div>
    </div>
  )
}

export default Day09App
