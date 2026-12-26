import React, { useEffect, useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Atom, Home as HomeIcon, ArrowLeft, ChevronRight, Snowflake } from 'lucide-react'
import { dayNavItems } from '../links/AppLinks'
import Snowfall from '../components/Snowfall'

const MainLayout = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const [snowEnabled, setSnowEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('react-projects-snow')
      return saved === null ? true : saved === 'true'
    } catch {
      return true
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('react-projects-snow', String(snowEnabled))
    } catch {
      // ignore storage errors
    }
  }, [snowEnabled])

  const activeDay = dayNavItems.find((item) => pathname.startsWith(item.path))
  const isHome = pathname === '/'

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#fff7fb] via-[#ffe8f3] to-[#f8e6f5] text-rose-950 overflow-x-clip">
      {/* Winter Snowfall Effect — controlled by the Home page Snow toggle */}
      {snowEnabled && <Snowfall />}

      {/* Soft ambient winter-pink background glows */}
      <div
        className="pointer-events-none fixed -top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-white/75 blur-3xl animate-float-slow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed top-1/3 -left-20 w-[26rem] h-[26rem] rounded-full bg-pink-300/35 blur-3xl animate-float-slow"
        style={{ animationDelay: '-3s' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-0 right-10 w-[24rem] h-[24rem] rounded-full bg-rose-200/45 blur-3xl animate-float-slow"
        style={{ animationDelay: '-6s' }}
        aria-hidden="true"
      />

      {/* Full-width Fixed Frosty Glass Top Navbar */}
      <header className="fixed top-0 inset-x-0 z-30 h-16 bg-white/75 backdrop-blur-xl border-b border-white/80 shadow-[0_6px_24px_-8px_rgba(236,72,153,0.22)]">
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 min-w-0 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#f472b6] via-[#ec4899] to-[#db2777] flex items-center justify-center shadow-md shadow-pink-300/60 group-hover:scale-105 group-hover:rotate-6 transition-all duration-200 shrink-0">
              <Atom className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-base sm:text-xl font-bold tracking-wide bg-gradient-to-r from-[#be185d] via-[#ec4899] to-[#f472b6] bg-clip-text text-transparent truncate">
                REACT PROJECTS
              </h1>
              {!isHome && activeDay && (
                <div className="flex items-center gap-1 text-[11px] text-pink-600/90 leading-tight truncate">
                  <span>{activeDay.label}</span>
                  <ChevronRight className="w-3 h-3 text-pink-400 shrink-0" />
                  <span className="font-semibold text-rose-900 truncate">{activeDay.project}</span>
                </div>
              )}
            </div>
          </Link>

          {/* Home page: Snow ON/OFF toggle */}
          {isHome ? (
            <button
              type="button"
              onClick={() => setSnowEnabled((prev) => !prev)}
              aria-pressed={snowEnabled}
              title={snowEnabled ? 'Turn off snowfall' : 'Turn on snowfall'}
              className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300 cursor-pointer shrink-0 ${
                snowEnabled
                  ? 'bg-gradient-to-r from-[#ec4899] to-[#db2777] text-white shadow-md shadow-pink-300/70 hover:from-[#db2777] hover:to-[#be185d] hover:scale-105'
                  : 'bg-white/85 border border-pink-200 text-[#be185d] hover:bg-pink-50 hover:border-pink-400 shadow-sm'
              }`}
            >
              <Snowflake className={`w-4 h-4 ${snowEnabled ? 'animate-spin' : ''}`} style={snowEnabled ? { animationDuration: '8s' } : undefined} />
              <span>{snowEnabled ? 'Snow On' : 'Snow Off'}</span>
            </button>
          ) : (
            /* Inside a day page: Back & Home buttons with comfortable spacing */
            <div className="flex items-center gap-4 sm:gap-5 shrink-0">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 rounded-xl bg-white/85 border border-pink-200 text-[#be185d] hover:bg-pink-50 hover:border-pink-400 hover:-translate-x-0.5 shadow-sm transition-all duration-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 rounded-xl bg-gradient-to-r from-[#ec4899] to-[#db2777] text-white hover:from-[#db2777] hover:to-[#be185d] shadow-md shadow-pink-300/60 hover:shadow-lg hover:shadow-pink-400/60 hover:-translate-y-0.5 transition-all duration-200"
              >
                <HomeIcon className="w-4 h-4" />
                <span>Home</span>
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pt-20 min-h-screen">
        <div className="px-5 py-6 sm:px-8 sm:py-10 lg:px-12 lg:py-12 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default MainLayout
