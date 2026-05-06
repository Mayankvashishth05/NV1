import { useState } from 'react';
import { 
  Building2, 
  Mail, 
  Phone, 
  Search, 
  Filter, 
  Plus,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Client } from '../types';
import { motion } from 'motion/react';
import { clsx } from 'clsx';

const MOCK_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'TechFlow Solutions',
    contactEmail: 'contact@techflow.io',
    status: 'ACTIVE',
    projectDetails: 'Monthly growth and SEO package with regular content updates.',
    assignedManager: '2',
    createdAt: '2023-11-12',
    subscriptionPlan: 'Digital Growth',
    subscriptionExpiry: '2024-12-31'
  },
  {
    id: '2',
    name: 'Nexus Alpha',
    contactEmail: 'hello@nexusalpha.com',
    status: 'PROSPECT',
    projectDetails: 'Identity rebranding and social media launch campaign.',
    assignedManager: '1',
    createdAt: '2024-04-20',
  },
  {
    id: '3',
    name: 'Cloud Nine Real Estate',
    contactEmail: 'marketing@c9re.com',
    status: 'ACTIVE',
    projectDetails: 'Premium Real Estate branding and property videography.',
    assignedManager: '2',
    createdAt: '2024-01-05',
    subscriptionPlan: 'Content Plus',
    subscriptionExpiry: '2024-06-15'
  }
];

export default function Clients() {
  const [clients, setClients] = useState<Client[]>(MOCK_CLIENTS);
  const [search, setSearch] = useState('');

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.contactEmail.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light tracking-tight">Clients</h1>
          <p className="text-light/50 mt-1">Portfolio and relationship management.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 rounded-2xl accent-gradient text-white font-bold shadow-lg shadow-accent/20">
          <Plus size={20} />
          <span>Add Client</span>
        </button>
      </div>

      {/* Actions */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-light/30" size={18} />
          <input 
            type="text" 
            placeholder="Search by company or email..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-light focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <button className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-light/60 flex items-center gap-2 hover:bg-white/10 transition-colors">
          <Filter size={18} />
          <span className="font-medium text-sm">Sort & Filter</span>
        </button>
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map((client, i) => (
          <motion.div
            key={client.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="group relative p-6 rounded-3xl glass-morphism hover:border-accent/40 transition-all duration-300 overflow-hidden"
          >
            {/* Status Indicator */}
            <div className={clsx(
              "absolute top-0 right-0 px-4 py-1 rounded-bl-2xl text-[10px] font-bold tracking-widest uppercase",
              client.status === 'ACTIVE' ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-500"
            )}>
              {client.status}
            </div>

            <div className="mb-4">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-highlight mb-4 group-hover:scale-110 transition-transform duration-300">
                <Building2 size={24} />
              </div>
              <h3 className="text-xl font-bold text-light truncate">{client.name}</h3>
              <p className="text-xs text-light/40 flex items-center gap-1 mt-1">
                <Mail size={12} /> {client.contactEmail}
              </p>
            </div>

            <p className="text-sm text-light/50 line-clamp-3 mb-6 bg-white/5 p-3 rounded-xl min-h-[80px]">
              {client.projectDetails || 'No project description provided.'}
            </p>

            <div className="space-y-3 mb-6">
              {client.subscriptionPlan && (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-light/40 flex items-center gap-1"><Zap size={14} className="text-highlight" /> Plan</span>
                  <span className="text-light font-semibold">{client.subscriptionPlan}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-xs">
                <span className="text-light/40 flex items-center gap-1"><ShieldCheck size={14} className="text-accent" /> Manager</span>
                <span className="text-light font-semibold">{client.assignedManager === '2' ? 'Ops Manager' : 'Admin'}</span>
              </div>
            </div>

            <button className="w-full py-3 rounded-2xl bg-accent text-white font-bold flex items-center justify-center gap-2 group-hover:bg-accent-hover transition-colors shadow-lg shadow-accent/10">
              <span>View Profile</span>
              <ArrowRight size={16} />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
