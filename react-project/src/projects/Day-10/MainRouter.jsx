import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

const MainRouter = () => {
  return (
    <div className="overflow-hidden">
      <Navbar />
      <div className="min-h-[440px] bg-gradient-to-br from-white/40 via-sky-50/40 to-blue-50/45 p-5 dark:from-black/25 dark:via-slate-950/35 dark:to-black/35 sm:p-8">
        <Outlet />
      </div>
    </div>
  )
}

export default MainRouter
