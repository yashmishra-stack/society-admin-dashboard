import { Outlet } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { Sidebar } from './Sidebar'
import { Navbar } from './Navbar'
import { useSidebar } from '../context/SidebarContext'

export function Layout() {
  const location = useLocation()
  const { collapsed } = useSidebar()
  return (
    <div className="min-h-screen">
      <Sidebar />
      <div
        className={clsx(
          'pb-20 md:pb-0 transition-[padding-left] duration-300 ease-out',
          collapsed ? 'md:pl-18' : 'md:pl-64'
        )}
      >
        <Navbar />
        <main className="p-4 md:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
