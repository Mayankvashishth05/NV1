import { ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Users, 
  CreditCard, 
  Calendar, 
  FileText, 
  Lightbulb, 
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';

interface SidebarProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
  { icon: Users, label: 'Clients', path: '/clients' },
  { icon: CreditCard, label: 'Accounting', path: '/accounting' },
  { icon: Calendar, label: 'Calendar', path: '/calendar' },
  { icon: FileText, label: 'Reports', path: '/reports' },
  { icon: Lightbulb, label: 'Social Ideas', path: '/social-ideas' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Layout({ children }: SidebarProps) {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-dark overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-[#333333] bg-[#1b1b1b]">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#6835d0] flex items-center justify-center font-bold text-white">N</div>
            <span className="font-bold text-xl tracking-tight text-light">Niorpixel <span className="text-highlight">Studio</span></span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => clsx(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-[#6835d0]/10 border-l-2 border-[#6835d0] text-white" 
                  : "text-[#a3a3a3] hover:text-[#ece7e5] hover:bg-white/5"
              )}
            >
              <item.icon size={20} className={clsx("opacity-80 group-hover:opacity-100")} />
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-6">
          <div className="p-4 rounded-xl bg-[#262626] border border-[#333333]">
            <p className="text-[10px] text-[#a3a3a3] uppercase tracking-widest font-semibold mb-2">Agency Health</p>
            <div className="flex justify-between items-end mb-1">
              <span className="text-lg font-bold text-light">82%</span>
              <span className="text-xs text-highlight">Optimal</span>
            </div>
            <div className="w-full bg-[#1b1b1b] h-1.5 rounded-full overflow-hidden">
              <div className="bg-highlight h-full w-[82%]"></div>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 mt-4 rounded-xl text-[#a3a3a3] hover:text-red-500 transition-colors text-sm"
          >
            <LogOut size={18} />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Desktop Header */}
        <header className="hidden md:flex h-20 border-b border-[#333333] items-center justify-between px-10 bg-[#1b1b1b]">
          <div>
            <p className="text-xs text-[#a3a3a3] font-medium uppercase tracking-wider">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
            <h2 className="text-lg font-semibold text-light">Agency <span className="text-accent underline underline-offset-4 decoration-2">Admin View</span></h2>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 pl-6 border-l border-[#333333]">
              <div className="text-right">
                <p className="text-sm font-semibold text-light">{user?.name}</p>
                <p className="text-[10px] text-[#a3a3a3] uppercase tracking-tighter">{user?.role}</p>
              </div>
              <div className="w-10 h-10 rounded-full accent-gradient p-[1px]">
                <div className="w-full h-full rounded-full bg-[#1b1b1b] flex items-center justify-center text-sm font-bold text-light overflow-hidden">
                  {user?.name.charAt(0)}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 border-b border-[#333333] bg-[#1b1b1b]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center font-bold text-white">N</div>
            <span className="font-bold text-lg text-light">Niorpixel OS</span>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 text-light/60 hover:text-white"
          >
            <Menu size={24} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        </div>
      </main>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-dark z-50 md:hidden flex flex-col"
            >
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg accent-gradient flex items-center justify-center font-bold text-white">N</div>
                  <span className="font-bold text-xl text-light">Niorpixel OS</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-light/60">
                  <X size={24} />
                </button>
              </div>
              
              <nav className="flex-1 px-4 py-2 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) => clsx(
                      "flex items-center gap-3 px-4 py-3 rounded-xl",
                      isActive ? "bg-accent text-white" : "text-light/60 hover:bg-white/5"
                    )}
                  >
                    <item.icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="p-4 border-t border-white/10">
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={20} />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
