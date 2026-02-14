import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Bell, ChevronDown, User } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import clsx from 'clsx'

export function Navbar() {
  const [searchFocused, setSearchFocused] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifCount] = useState(3)
  const profileRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b border-white/20 bg-white/10 dark:bg-black/10 backdrop-blur-xl">
      <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex flex-1 items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className={clsx(
                'absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors',
                searchFocused ? 'text-neon-cyan' : 'text-gray-400 dark:text-gray-500'
              )}
            />
            <input
              type="search"
              placeholder="Search societies, events..."
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="w-full rounded-2xl border border-white/20 bg-white/10 py-2 pl-10 pr-4 text-sm placeholder-gray-500 focus:border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/30 dark:bg-black/10 dark:placeholder-gray-400"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            className="relative rounded-2xl p-2 text-gray-600 hover:bg-white/10 dark:text-gray-400"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {notifCount > 0 && (
              <motion.span
                className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              >
                {notifCount}
              </motion.span>
            )}
          </motion.button>
          <ThemeToggle />
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((o) => !o)}
              className="flex items-center gap-2 rounded-2xl glass px-3 py-2 shadow-soft dark:shadow-soft-dark"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-neon-cyan/20">
                <User className="h-4 w-4 text-neon-cyan" />
              </div>
              <span className="hidden text-sm font-medium md:inline">Profile</span>
              <ChevronDown
                className={clsx('h-4 w-4 transition-transform', profileOpen && 'rotate-180')}
              />
            </button>
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute right-0 top-full mt-2 w-48 rounded-2xl glass p-2 shadow-soft dark:shadow-soft-dark"
                >
                  <button
                    type="button"
                    className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-white/10"
                  >
                    My profile
                  </button>
                  <button
                    type="button"
                    className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-white/10"
                  >
                    Settings
                  </button>
                  <button
                    type="button"
                    className="w-full rounded-xl px-3 py-2 text-left text-sm text-rose-500 hover:bg-white/10"
                  >
                    Sign out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}
