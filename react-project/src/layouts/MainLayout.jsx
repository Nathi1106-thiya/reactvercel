import React from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Orbit, Home as HomeIcon, ArrowLeft, ChevronRight, Moon, Sun } from 'lucide-react'
import { dayNavItems } from '../links/AppLinks'
import { useTheme } from '../context/ThemeContext'
import SpaceBackground from '../components/SpaceBackground'
import ActionButton from '../components/ui/ActionButton'

const MainLayout = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { isDark, toggleTheme } = useTheme()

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
    <div className="relative min-h-screen text-slate-900 dark:text-amber-50 overflow-x-clip">
      {/* Procedural Realistic Rotating Black Hole / Milky Way Background (zero photos) */}
      <SpaceBackground />

      {/* Full-width Fixed Transparent Glass Cosmic Navbar */}
      <header className="fixed top-0 inset-x-0 z-30 h-16 bg-white/38 dark:bg-black/38 backdrop-blur-md border-b border-white/60 dark:border-white/14 shadow-[0_8px_24px_-10px_rgba(29,78,216,0.14)] dark:shadow-[0_8px_28px_-8px_rgba(0,0,0,0.75)]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-3 sm:gap-4">
          {/* Logo & Active Day Breadcrumb */}
          <Link to="/" className="flex items-center gap-3 min-w-0 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-900 via-blue-700 to-sky-500 dark:from-amber-100 dark:via-amber-200 dark:to-amber-400 flex items-center justify-center shadow-md shadow-sky-400/40 dark:shadow-[0_0_20px_rgba(251,191,36,0.35)] group-hover:scale-105 group-hover:rotate-12 transition-all duration-300 shrink-0">
              <Orbit className="w-5 h-5 text-white dark:text-slate-950" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-base sm:text-xl font-bold tracking-wide bg-gradient-to-r from-blue-950 via-blue-800 to-sky-600 dark:from-white dark:via-amber-100 dark:to-amber-300 bg-clip-text text-transparent truncate">
                REACT PROJECTS
              </h1>
              {!isHome && activeDay && (
                <div className="flex items-center gap-1 text-[11px] text-blue-900/75 dark:text-amber-100/75 leading-tight truncate">
                  <span>{activeDay.label}</span>
                  <ChevronRight className="w-3 h-3 text-sky-600/80 dark:text-amber-300/60 shrink-0" />
                  <span className="font-semibold text-blue-950 dark:text-white truncate">
                    {activeDay.project}
                  </span>
                </div>
              )}
            </div>
          </Link>

          {/* Right Action Controls: Theme Toggle on ALL pages + Back/Home inside day pages */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <ActionButton
              onClick={toggleTheme}
              variant={isDark ? 'outline' : 'outline'}
              rounded="rounded-full"
              aria-label={isDark ? 'Switch to Light Space Mode' : 'Switch to Dark Galaxy Mode'}
              aria-pressed={isDark}
              title={isDark ? 'Switch to White Space Mode' : 'Switch to Dark Galaxy Mode'}
              className="!px-3 sm:!px-4"
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-slate-100" />
                  <span className="hidden sm:inline">White Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-800" />
                  <span className="hidden sm:inline">Dark Mode</span>
                </>
              )}
            </ActionButton>

            {!isHome && (
              <>
                <ActionButton
                  onClick={handleBack}
                  variant="outline"
                  className="hover:-translate-x-0.5 !px-3 sm:!px-4"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back</span>
                </ActionButton>

                <ActionButton to="/" variant="primary" className="!px-3 sm:!px-4">
                  <HomeIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">Home</span>
                </ActionButton>
              </>
            )}
          </div>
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
