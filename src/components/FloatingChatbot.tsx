import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

export function FloatingChatbot() {
  return (
    <motion.button
      type="button"
      className="fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple text-white shadow-glow md:bottom-8"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Open AI chat"
    >
      <motion.span
        className="absolute inset-0 rounded-full border-2 border-neon-cyan/50"
        animate={{
          scale: [1, 1.4, 1.4],
          opacity: [0.5, 0, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeOut',
        }}
      />
      <motion.span
        animate={{ y: [0, -4, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <MessageCircle className="h-6 w-6" />
      </motion.span>
    </motion.button>
  )
}
