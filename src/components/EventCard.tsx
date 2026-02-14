import { motion } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'
import clsx from 'clsx'

interface EventCardProps {
  title: string
  date: string
  venue: string
  capacity: number
  registered: number
  status: 'open' | 'full' | 'closed'
  society: string
  className?: string
}

const statusConfig = {
  open: { label: 'Open', className: 'bg-emerald-500/20 text-emerald-400' },
  full: { label: 'Full', className: 'bg-amber-500/20 text-amber-400' },
  closed: { label: 'Closed', className: 'bg-gray-500/20 text-gray-400' },
}

export function EventCard({
  title,
  date,
  venue,
  capacity,
  registered,
  status,
  society,
  className,
}: EventCardProps) {
  const pct = capacity > 0 ? Math.min(100, (registered / capacity) * 100) : 0
  const config = statusConfig[status]

  return (
    <motion.div
      className={clsx(
        'rounded-3xl glass p-6 shadow-soft dark:shadow-soft-dark',
        'transition-all duration-300 hover:shadow-glow dark:hover:shadow-glow',
        'hover:border-neon-cyan/30',
        className
      )}
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-xs font-medium text-neon-cyan">{society}</span>
            <motion.span
              className={clsx(
                'rounded-xl px-2 py-0.5 text-xs font-medium',
                config.className
              )}
              animate={
                status === 'open'
                  ? { opacity: [1, 0.7, 1] }
                  : {}
              }
              transition={
                status === 'open'
                  ? { duration: 2, repeat: Infinity }
                  : {}
              }
            >
              {config.label}
            </motion.span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
          <div className="mt-2 flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {date}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {venue}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs">
          <span className="text-gray-500 dark:text-gray-400">Capacity</span>
          <span className="font-medium text-gray-700 dark:text-gray-300">
            {registered} / {capacity}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/20 dark:bg-black/20">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
