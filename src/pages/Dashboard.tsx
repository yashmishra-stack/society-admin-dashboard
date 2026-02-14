import { motion } from 'framer-motion'
import { Users, Calendar, TrendingUp, Award } from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { StatCard } from '../components/StatCard'
import { GlassCard } from '../components/GlassCard'

const lineData = [
  { name: 'Mon', events: 12, members: 45 },
  { name: 'Tue', events: 18, members: 52 },
  { name: 'Wed', events: 15, members: 58 },
  { name: 'Thu', events: 22, members: 61 },
  { name: 'Fri', events: 28, members: 70 },
  { name: 'Sat', events: 20, members: 65 },
  { name: 'Sun', events: 14, members: 55 },
]

const doughnutData = [
  { name: 'Tech', value: 35, color: '#00f5ff' },
  { name: 'Cultural', value: 28, color: '#a855f7' },
  { name: 'Sports', value: 22, color: '#22c55e' },
  { name: 'Academic', value: 15, color: '#f59e0b' },
]

const recentActivity = [
  { id: 1, text: 'New member joined Tech Society', time: '2m ago' },
  { id: 2, text: 'Event "Hack Night" registration opened', time: '15m ago' },
  { id: 3, text: 'Cultural fest schedule published', time: '1h ago' },
  { id: 4, text: 'Sports Society practice at 5 PM', time: '2h ago' },
]

const upcomingEvents = [
  { id: 1, title: 'Hack Night', date: 'Feb 16', society: 'Tech' },
  { id: 2, title: 'Dance Workshop', date: 'Feb 18', society: 'Cultural' },
  { id: 3, title: 'Cricket Finals', date: 'Feb 20', society: 'Sports' },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export function Dashboard() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
          Dashboard
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Overview of your society activity
        </p>
      </div>

      <motion.div
        variants={container}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <motion.div variants={item}>
          <StatCard
            title="Total Societies"
            value={24}
            icon={Users}
            trend={{ value: 12, label: 'vs last month' }}
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            title="Upcoming Events"
            value={18}
            icon={Calendar}
            trend={{ value: 8, label: 'this week' }}
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            title="Active Members"
            value={1247}
            icon={TrendingUp}
            trend={{ value: 5, label: 'vs last week' }}
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            title="Events This Month"
            value={42}
            icon={Award}
            trend={{ value: 23, label: 'vs last month' }}
          />
        </motion.div>
      </motion.div>

      <motion.div variants={item} className="grid gap-6 lg:grid-cols-2">
        <GlassCard className="overflow-hidden">
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            Activity Overview
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-white/10" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '1rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(12px)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="events"
                  stroke="#00f5ff"
                  strokeWidth={2}
                  dot={{ fill: '#00f5ff', r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="members"
                  stroke="#a855f7"
                  strokeWidth={2}
                  dot={{ fill: '#a855f7', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            Society Distribution
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={doughnutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                >
                  {doughnutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: '1rem',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(12px)',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div variants={item} className="grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            Recent Activity
          </h2>
          <ul className="space-y-3">
            {recentActivity.map((a) => (
              <li
                key={a.id}
                className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 dark:bg-black/5"
              >
                <span className="text-sm text-gray-700 dark:text-gray-300">{a.text}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{a.time}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard>
          <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
            Upcoming Events
          </h2>
          <ul className="space-y-3">
            {upcomingEvents.map((e) => (
              <li
                key={e.id}
                className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 dark:bg-black/5"
              >
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{e.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{e.society}</p>
                </div>
                <span className="rounded-xl bg-neon-cyan/20 px-3 py-1 text-sm font-medium text-neon-cyan">
                  {e.date}
                </span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
