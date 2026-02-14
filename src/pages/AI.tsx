import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { GlassCard } from '../components/GlassCard'

export function AI() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
          AI Recommendations
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Personalized society and event suggestions
        </p>
      </div>

      <GlassCard className="relative overflow-hidden">
        <motion.span
          className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-2xl bg-neon-cyan/20"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles className="h-5 w-5 text-neon-cyan" />
        </motion.span>
        <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
          Based on your interests
        </h2>
        <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
          Our AI suggests societies and events that match your profile and past activity.
        </p>
        <ul className="space-y-3">
          {[
            'Tech Society — You attended 3 hackathons this year.',
            'Cultural Committee — You showed interest in dance and music events.',
            'Literary Society — Your reading history suggests you might enjoy debates.',
          ].map((text, i) => (
            <motion.li
              key={i}
              className="flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-3 text-sm text-gray-700 dark:text-gray-300"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-neon-cyan" />
              {text}
            </motion.li>
          ))}
        </ul>
      </GlassCard>
    </motion.div>
  )
}
