import React from 'react'
import ActionButton from '../components/ui/ActionButton'

const NotFound = () => {
  return (
    <div className="animate-fade-in-up backdrop-blur-xl rounded-3xl p-10 text-center max-w-md mx-auto mt-10 bg-white/85 border border-slate-300/80 shadow-xl dark:bg-black/60 dark:border-white/20 dark:shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
      <p className="font-display text-7xl font-extrabold bg-gradient-to-b from-slate-900 to-slate-400 dark:from-white dark:to-slate-500 bg-clip-text text-transparent mb-3">
        404
      </p>
      <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Signal Lost — Page Not Found
      </h2>
      <ActionButton to="/" variant="primary" className="px-6 py-2.5">
        Back to Home
      </ActionButton>
    </div>
  )
}

export default NotFound
