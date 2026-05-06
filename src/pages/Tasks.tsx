import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Calendar as CalendarIcon,
  User as UserIcon,
  CheckSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Task } from '../types';
import { clsx } from 'clsx';

const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Design Hero Section for Neorpixel',
    description: 'Create a high-fidelity mockup for the new agency landing page.',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    assignedTo: '3',
    createdBy: '1',
    dueDate: '2024-05-10',
    createdAt: '2024-05-01',
    notes: 'Use the new color palette.'
  },
  {
    id: '2',
    title: 'Content Strategy for LinkedIn',
    description: 'Plan out the next 2 weeks of posts for the growing agency.',
    status: 'TODO',
    priority: 'MEDIUM',
    assignedTo: '3',
    createdBy: '2',
    dueDate: '2024-05-15',
    createdAt: '2024-05-02'
  },
  {
    id: '3',
    title: 'Invoice Client: TechFlow',
    description: 'Send out the monthly invoice for the digital growth package.',
    status: 'COMPLETED',
    priority: 'HIGH',
    assignedTo: '1',
    createdBy: '1',
    dueDate: '2024-05-05',
    createdAt: '2024-05-01'
  }
];

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [filter, setFilter] = useState<'ALL' | 'TODO' | 'IN_PROGRESS' | 'COMPLETED'>('ALL');
  const [search, setSearch] = useState('');

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === 'ALL' || task.status === filter;
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'text-red-400 bg-red-400/10';
      case 'MEDIUM': return 'text-yellow-400 bg-yellow-400/10';
      case 'LOW': return 'text-blue-400 bg-blue-400/10';
      default: return 'text-light/40 bg-white/5';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'border-green-400 text-green-400';
      case 'IN_PROGRESS': return 'border-highlight text-highlight';
      case 'TODO': return 'border-light/20 text-light/40';
      default: return 'border-light/20 text-light/40';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light tracking-tight">Tasks</h1>
          <p className="text-light/50 mt-1">Manage and track your agency projects.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 rounded-2xl accent-gradient text-white font-bold shadow-lg shadow-accent/20 hover:scale-[1.02] transition-transform">
          <Plus size={20} />
          <span>Create Task</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-light/30" size={18} />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-light focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/10">
          {['ALL', 'TODO', 'IN_PROGRESS', 'COMPLETED'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={clsx(
                "px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                filter === f ? "bg-accent text-white shadow-md shadow-accent/20" : "text-light/40 hover:text-light"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredTasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-5 bg-card border border-border rounded-2xl group transition-all duration-300 hover:border-accent/40"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={clsx("text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider", getPriorityColor(task.priority).replace('/10', '/20'))}>
                      {task.priority}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-light group-hover:text-highlight transition-colors mb-2">{task.title}</h3>
                  <p className="text-sm text-[#a3a3a3] line-clamp-2 mb-4 leading-relaxed">{task.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-6 text-[10px] text-[#a3a3a3] font-bold uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-accent">
                        <UserIcon size={12} />
                      </div>
                      <span>{task.assignedTo === '3' ? 'Sami Designer' : 'Admin'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CalendarIcon size={12} className="text-highlight" />
                      <span>{task.dueDate}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end justify-between self-stretch">
                  <button className="p-2 text-[#a3a3a3] hover:text-white transition-colors">
                    <MoreVertical size={18} />
                  </button>
                  <span className={clsx("text-[10px] px-3 py-1 rounded border uppercase font-bold", getStatusColor(task.status).replace('border-green-400', 'border-green-900/50').replace('border-highlight', 'border-highlight/50'))}>
                    {task.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredTasks.length === 0 && (
          <div className="py-20 text-center">
            <div className="inline-flex p-6 rounded-full bg-white/5 mb-4 text-light/20">
              <CheckSquare size={48} />
            </div>
            <h3 className="text-xl font-bold text-light">No tasks found</h3>
            <p className="text-light/40 mt-2">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
}
