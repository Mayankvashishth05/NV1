import { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus,
  Clock,
  MapPin,
  Calendar as CalendarIcon
} from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday, isSameDay, addMonths, subMonths } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';

const MOCK_EVENTS = [
  { id: '1', date: new Date(), title: 'TechFlow Sync', type: 'MEETING' },
  { id: '2', date: new Date(), title: 'Hero Mockup Due', type: 'DEADLINE' },
  { id: '3', date: new Date(new Date().setDate(new Date().getDate() + 2)), title: 'Client Workshop', type: 'EVENT' },
];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light tracking-tight">Calendar</h1>
          <p className="text-light/50 mt-1">Plan and coordinate agency schedules.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 rounded-2xl accent-gradient text-white font-bold shadow-lg shadow-accent/20">
          <Plus size={20} />
          <span>New Event</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Calendar Grid */}
        <div className="lg:col-span-3 p-6 rounded-3xl glass-morphism">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-light">{format(currentDate, 'MMMM yyyy')}</h3>
            <div className="flex items-center gap-2">
              <button onClick={prevMonth} className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-light/60"><ChevronLeft size={20}/></button>
              <button onClick={() => setCurrentDate(new Date())} className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-light/60">Today</button>
              <button onClick={nextMonth} className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-light/60"><ChevronRight size={20}/></button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="bg-dark/40 py-3 text-center text-[10px] font-bold uppercase tracking-widest text-light/30 border-b border-white/5">
                {day}
              </div>
            ))}
            {days.map((day, i) => {
              const hasEvents = MOCK_EVENTS.filter(e => isSameDay(e.date, day));
              return (
                <div 
                  key={day.toString()} 
                  className={clsx(
                    "min-h-[120px] bg-dark/20 p-2 border-b border-r border-white/5 transition-colors hover:bg-white/[0.02] relative",
                    !isSameMonth(day, monthStart) && "opacity-20",
                    isToday(day) && "bg-accent/5"
                  )}
                >
                  <span className={clsx(
                    "text-xs font-bold w-6 h-6 flex items-center justify-center rounded-lg mb-2",
                    isToday(day) ? "bg-accent text-white" : "text-light/40"
                  )}>
                    {format(day, 'd')}
                  </span>
                  <div className="space-y-1">
                    {hasEvents.map(e => (
                      <div key={e.id} className={clsx(
                        "text-[9px] px-2 py-1 rounded-md font-bold truncate",
                        e.type === 'DEADLINE' ? "bg-red-500/20 text-red-400 border border-red-500/20" : "bg-highlight/20 text-highlight border border-highlight/20"
                      )}>
                        {e.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar: Upcoming & Schedule */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl glass-morphism">
            <h4 className="font-bold text-light mb-4 flex items-center gap-2">
              <Clock size={18} className="text-accent" /> Upcoming
            </h4>
            <div className="space-y-4">
              {MOCK_EVENTS.map(event => (
                <div key={event.id} className="p-4 rounded-2xl bg-white/5 border-l-4 border-highlight">
                  <p className="text-sm font-bold text-light">{event.title}</p>
                  <p className="text-xs text-light/40 mt-1">{format(event.date, 'MMM d, h:mm a')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
