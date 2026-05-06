import { useAuth } from '../contexts/AuthContext';
import { 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Users, 
  ArrowUpRight,
  Calendar as CalendarIcon,
  MessageSquare
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { motion } from 'motion/react';

const REVENUE_DATA = [
  { name: 'Jan', value: 45000 },
  { name: 'Feb', value: 52000 },
  { name: 'Mar', value: 48000 },
  { name: 'Apr', value: 61000 },
  { name: 'May', value: 55000 },
  { name: 'Jun', value: 67000 },
];

const TASK_DATA = [
  { name: 'Mon', completed: 12, pending: 5 },
  { name: 'Tue', completed: 15, pending: 3 },
  { name: 'Wed', completed: 10, pending: 8 },
  { name: 'Thu', completed: 18, pending: 2 },
  { name: 'Fri', completed: 14, pending: 4 },
];

export default function Dashboard() {
  const { user } = useAuth();

  const stats = [
    { label: 'Active Projects', value: '12', icon: Clock, color: 'text-highlight' },
    { label: 'Total Clients', value: '48', icon: Users, color: 'text-accent' },
    { label: 'Tasks Done', value: '85%', icon: CheckCircle2, color: 'text-green-400' },
    { label: 'Monthly Revenue', value: '$67,400', icon: TrendingUp, color: 'text-highlight' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light tracking-tight">
            Hero Dashboard
          </h1>
          <p className="text-light/50 mt-1">Welcome back, {user?.name}. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">
            View Analytics
          </button>
          <button className="px-4 py-2 rounded-xl accent-gradient text-white text-sm font-bold shadow-lg shadow-accent/20">
            + New Task
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-[#262626] rounded-2xl border border-[#333333] flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <p className="text-sm text-[#a3a3a3]">{stat.label}</p>
              <span className={clsx("text-xs font-mono", stat.color.replace('text-', 'text-[#').replace('green-400', '2cc3e6'))}>
                {i === 0 ? '+12.4%' : i === 1 ? 'Hot' : 'On Track'}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-3xl font-bold text-light">{stat.value}</h3>
              <p className="text-[10px] text-[#a3a3a3] uppercase tracking-wider mt-1">Updated 2m ago</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Operations Feed */}
        <div className="xl:col-span-2 bg-[#262626] rounded-2xl p-6 border border-[#333333] flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-light">Core Operations Feed</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-[#1b1b1b] rounded-full text-[10px] uppercase font-bold text-[#a3a3a3]">All Activities</span>
              <span className="px-3 py-1 bg-[#6835d0]/20 rounded-full text-[10px] uppercase font-bold text-[#6835d0]">High Priority</span>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { type: 'PRJ', title: 'Global Logistics: Brand Evolution', desc: 'Design Phase • Assigned to Sarah M.', status: 'Overdue', time: '2h ago', statusColor: 'text-red-500 border-red-900/50' },
              { type: 'SUB', title: 'CloudVantage Premium Subscription', desc: 'Renewal processed successfully', status: 'Paid', time: '5h ago', statusColor: 'text-green-500 border-green-900/50' },
              { type: 'SOC', title: 'New Social Idea: "AI in Creative"', desc: 'Drafted by Content Team • Needs Review', status: 'Draft', time: '12h ago', statusColor: 'text-[#a3a3a3] border-[#333333]' },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 border-b border-[#333333] last:border-0">
                <div className="w-10 h-10 bg-[#333333] rounded-lg flex items-center justify-center font-mono text-xs text-highlight">{activity.type}</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-light">{activity.title}</p>
                  <p className="text-[10px] text-[#a3a3a3]">{activity.desc}</p>
                </div>
                <div className="text-right">
                  <span className={clsx("text-[10px] px-2 py-0.5 rounded border uppercase", activity.statusColor)}>{activity.status}</span>
                  <p className="text-[10px] text-[#a3a3a3] mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insight Panel */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#6835d0] to-[#2cc3e6] rounded-2xl p-6 text-white shadow-xl shadow-accent/20">
            <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
              <TrendingUp size={16} /> Niorpixel AI
            </h3>
            <p className="text-xs mt-3 opacity-90 leading-relaxed font-medium">
              "Based on current velocity, Sarah's team will likely finish the Branding project 2 days early. Suggest reassigning Next-Gen SaaS UI to her by Wednesday."
            </p>
            <button className="mt-4 w-full py-2.5 bg-white/20 hover:bg-white/30 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">
              Accept Insight
            </button>
          </div>

          <div className="bg-[#262626] rounded-2xl p-6 border border-[#333333]">
            <h3 className="font-semibold mb-4 text-sm text-light">Upcoming Follow-ups</h3>
            <div className="space-y-4">
              {[
                { dot: 'bg-highlight', title: 'Nexus Corp Proposal', time: '10:00 AM' },
                { dot: 'bg-accent', title: 'Q4 Strategy Sync', time: '02:30 PM' },
                { dot: 'bg-[#333333]', title: 'Artisan Coffee Ltd', time: 'Tomorrow' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className={clsx("w-2 h-2 rounded-full", item.dot)}></div>
                  <p className="text-xs flex-1 text-light/70">{item.title}</p>
                  <span className="text-[10px] text-[#a3a3a3]">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Events & Followups */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Today's Events */}
        <div className="p-6 rounded-3xl glass-morphism">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-light">Today's Schedule</h3>
            <CalendarIcon size={18} className="text-light/40" />
          </div>
          <div className="space-y-4">
            {[
              { time: '10:00 AM', title: 'Creative Feedback Sync', tag: 'Internal' },
              { time: '01:30 PM', title: 'Client Onboarding: TechFlow', tag: 'Client' },
              { time: '04:00 PM', title: 'Design Review', tag: 'Design' },
            ].map((event) => (
              <div key={event.title} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="text-xs font-bold text-highlight whitespace-nowrap pt-1">{event.time}</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-light">{event.title}</p>
                  <span className="text-[10px] uppercase tracking-wider text-light/40 font-bold">{event.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Follow-ups */}
        <div className="p-6 rounded-3xl glass-morphism">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg text-light">Pulse Reminders</h3>
            <MessageSquare size={18} className="text-light/40" />
          </div>
          <div className="space-y-4">
            {[
              { name: 'Sarah Miller', action: 'Send Proposal', date: '2h ago' },
              { name: 'Nexus Corp', action: 'Payment Reminder', date: '5h ago' },
              { name: 'David Chen', action: 'Approve Daily Report', date: '1d ago' },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border-l-4 border-accent">
                <div>
                  <p className="text-sm font-semibold text-light">{item.name}</p>
                  <p className="text-xs text-light/40 italic">{item.action}</p>
                </div>
                <span className="text-xs text-light/30">{item.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
