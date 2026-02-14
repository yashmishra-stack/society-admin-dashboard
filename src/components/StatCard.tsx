import { motion, useSpring } from 'framer-motion'
import { useEffect } from 'react'
import clsx from 'clsx'
import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: number
  icon: LucideIcon
  trend?: { value: number; label: string }
  className?: string
}

function useCountUp(end: number, _duration = 1.5, isVisible = true) {
  const spring = useSpring(0, { stiffness: 50, damping: 30 })
  useEffect(() => {
    if (isVisible) {
      spring.set(end)
    } else {
      spring.set(0)
    }
  }, [end, isVisible, spring])
  return spring
}

export function StatCard({ title, value, icon: Icon, trend, className }: StatCardProps) {
  const count = useCountUp(value)

  return (
    <motion.div
      className={clsx(
        'rounded-3xl glass p-6 shadow-soft dark:shadow-soft-dark',
        'transition-shadow duration-300 hover:shadow-glow dark:hover:shadow-glow',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <motion.p
            className="mt-1 text-2xl font-bold text-gray-900 dark:text-white tabular-nums"
            initial={false}
          >
            {count}
          </motion.p>
          {trend && (
            <p
              className={clsx(
                'mt-1 text-xs font-medium',
                trend.value >= 0 ? 'text-emerald-500' : 'text-rose-500'
              )}
            >
              {trend.value >= 0 ? '+' : ''}{trend.value}% {trend.label}
            </p>
          )}
        </div>
        <div className="rounded-2xl bg-neon-cyan/10 dark:bg-neon-cyan/20 p-3">
          <Icon className="h-6 w-6 text-neon-cyan" />
        </div>
      </div>
    </motion.div>
  )
}
