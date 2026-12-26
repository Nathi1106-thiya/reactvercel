import React from 'react'
import ActionButton from '../components/ui/ActionButton'

const NotFound = () => {
  return (
    <div className="animate-fade-in-up bg-white/85 backdrop-blur-md border border-pink-200 rounded-3xl shadow-lg shadow-pink-200/40 p-10 text-center max-w-md mx-auto mt-10">
      <p className="font-display text-7xl font-extrabold bg-gradient-to-r from-pink-500 to-rose-600 bg-clip-text text-transparent mb-3">
        404
      </p>
      <h2 className="font-display text-2xl font-bold text-rose-950 mb-6">Page Not Found</h2>
      <ActionButton to="/" variant="primary" className="px-6 py-2.5">
        Back to Home
      </ActionButton>
    </div>
  )
}

export default NotFound
