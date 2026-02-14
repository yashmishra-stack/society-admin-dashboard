import { motion } from 'framer-motion'
import { SocietyCard } from '../components/SocietyCard'

const societies = [
  {
    id: 1,
    name: 'Tech Society',
    description: 'Coding workshops, hackathons, and tech talks for aspiring developers.',
    members: 320,
    category: 'Tech',
  },
  {
    id: 2,
    name: 'Cultural Committee',
    description: 'Annual fest, dance, music, and drama. Bring culture to campus.',
    members: 280,
    category: 'Cultural',
  },
  {
    id: 3,
    name: 'Sports Club',
    description: 'Cricket, football, basketball and more. Stay fit, compete, have fun.',
    members: 450,
    category: 'Sports',
  },
  {
    id: 4,
    name: 'Literary Society',
    description: 'Debates, creative writing, and book clubs for wordsmiths.',
    members: 156,
    category: 'Academic',
  },
  {
    id: 5,
    name: 'Photography Club',
    description: 'Learn photography, organize exhibitions, and capture moments.',
    members: 98,
    category: 'Creative',
  },
  {
    id: 6,
    name: 'Music Society',
    description: 'Bands, choir, and open mics. For everyone who loves music.',
    members: 210,
    category: 'Cultural',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export function Societies() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
          Societies
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Explore and join campus societies
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {societies.map((s) => (
          <motion.div key={s.id} variants={item}>
            <SocietyCard
              name={s.name}
              description={s.description}
              members={s.members}
              category={s.category}
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
