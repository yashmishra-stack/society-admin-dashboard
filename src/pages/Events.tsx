import { motion } from 'framer-motion'
import { EventCard } from '../components/EventCard'

const events = [
  {
    id: 1,
    title: 'Hack Night',
    date: 'Feb 16, 6:00 PM',
    venue: 'CS Block Room 101',
    capacity: 80,
    registered: 62,
    status: 'open' as const,
    society: 'Tech Society',
  },
  {
    id: 2,
    title: 'Dance Workshop',
    date: 'Feb 18, 4:00 PM',
    venue: 'Auditorium',
    capacity: 50,
    registered: 50,
    status: 'full' as const,
    society: 'Cultural Committee',
  },
  {
    id: 3,
    title: 'Cricket Finals',
    date: 'Feb 20, 3:00 PM',
    venue: 'Main Ground',
    capacity: 200,
    registered: 145,
    status: 'open' as const,
    society: 'Sports Club',
  },
  {
    id: 4,
    title: 'Debate Championship',
    date: 'Feb 22, 10:00 AM',
    venue: 'Seminar Hall',
    capacity: 60,
    registered: 28,
    status: 'open' as const,
    society: 'Literary Society',
  },
  {
    id: 5,
    title: 'Photo Walk',
    date: 'Feb 24, 7:00 AM',
    venue: 'Campus & City',
    capacity: 30,
    registered: 30,
    status: 'full' as const,
    society: 'Photography Club',
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
}

const listItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function Events() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
          Events
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Upcoming events and registrations
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {events.map((e) => (
          <motion.div key={e.id} variants={listItem}>
            <EventCard
              title={e.title}
              date={e.date}
              venue={e.venue}
              capacity={e.capacity}
              registered={e.registered}
              status={e.status}
              society={e.society}
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
