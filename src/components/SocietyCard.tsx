import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import clsx from 'clsx'

interface SocietyCardProps {
  name: string
  description: string
  members: number
  category: string
  className?: string
}

export function SocietyCard({
  name,
  description,
  members,
  category,
  className,
}: SocietyCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovering(false)
  }

  const handleMouseEnter = () => setIsHovering(true)

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={clsx('perspective-[1000px]', className)}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className={clsx(
          'rounded-3xl glass p-6 shadow-soft dark:shadow-soft-dark',
          'transition-shadow duration-300',
          isHovering && 'shadow-glow dark:shadow-glow'
        )}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.03, z: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="mb-3 inline-block rounded-xl bg-neon-cyan/20 px-3 py-1 text-xs font-medium text-neon-cyan">
          {category}
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
          {description}
        </p>
        <p className="mt-4 text-sm font-medium text-gray-500 dark:text-gray-400">
          {members} members
        </p>
      </motion.div>
    </motion.div>
  )
}
