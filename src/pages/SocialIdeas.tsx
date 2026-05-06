import { useState } from 'react';
import { 
  Instagram, 
  Linkedin, 
  Youtube, 
  Lightbulb, 
  Plus, 
  Search,
  Tag as TagIcon,
  MessageSquare,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { SocialIdea } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';

const MOCK_IDEAS: SocialIdea[] = [
  {
    id: '1',
    title: '5 Steps to Viral Reels',
    content: 'Focus on hook, fast cuts, and trending audio with a twist.',
    category: 'REEL',
    tags: ['education', 'growth'],
    status: 'IDEA',
    createdAt: '2024-05-01'
  },
  {
    id: '2',
    title: 'Agency Design Process Reveal',
    content: 'BTS of how we built Niorpixel OS.',
    category: 'INSTAGRAM',
    tags: ['bts', 'branding'],
    status: 'PLANNED',
    createdAt: '2024-05-02'
  },
  {
    id: '3',
    title: 'The Future of AI in Branding',
    content: 'Long form insights for LinkedIn on agency scaling.',
    category: 'LINKEDIN',
    tags: ['ai', 'vision'],
    status: 'PUBLISHED',
    createdAt: '2024-05-03'
  }
];

export default function SocialIdeas() {
  const [ideas, setIdeas] = useState<SocialIdea[]>(MOCK_IDEAS);
  const [search, setSearch] = useState('');

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'INSTAGRAM': return <Instagram size={18} />;
      case 'REEL': return <Instagram size={18} className="text-pink-500" />;
      case 'LINKEDIN': return <Linkedin size={18} className="text-blue-500" />;
      default: return <Youtube size={18} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'IDEA': return 'bg-white/5 text-light/40';
      case 'PLANNED': return 'bg-highlight/10 text-highlight';
      case 'PUBLISHED': return 'bg-green-500/10 text-green-400';
      default: return 'bg-white/5 text-light/40';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light tracking-tight flex items-center gap-2">
            Social Ideas <Sparkles className="text-highlight" size={24} />
          </h1>
          <p className="text-light/50 mt-1">Capture content inspiration and plan campaign ideas.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-accent text-white font-bold shadow-lg shadow-accent/20">
          <Plus size={20} />
          <span>Add New Idea</span>
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-light/30" size={18} />
        <input 
          type="text" 
          placeholder="Filter ideas by title or tags..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-light focus:outline-none focus:border-accent transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {ideas.filter(i => i.title.toLowerCase().includes(search.toLowerCase())).map((idea, idx) => (
            <motion.div
              key={idea.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 rounded-3xl glass-morphism group hover:bg-white/[0.04] transition-all cursor-pointer border-l-4 border-transparent hover:border-accent"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-xl bg-white/5 text-light/60">
                  {getCategoryIcon(idea.category)}
                </div>
                <span className={clsx("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider", getStatusColor(idea.status))}>
                  {idea.status}
                </span>
              </div>

              <h3 className="text-lg font-bold text-light group-hover:text-highlight transition-colors mb-2">{idea.title}</h3>
              <p className="text-sm text-light/50 line-clamp-2 mb-4 leading-relaxed">{idea.content}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {idea.tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-md bg-white/5 text-light/30 font-bold uppercase tracking-widest">
                    <TagIcon size={8} /> {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-2 text-xs text-light/30">
                  <MessageSquare size={14} />
                  <span>3 comments</span>
                </div>
                <button className="text-highlight text-xs font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Open Board <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
