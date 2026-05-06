import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  Shield, 
  Bell, 
  Globe, 
  Briefcase,
  Zap,
  Save
} from 'lucide-react';
import { motion } from 'motion/react';

export default function Settings() {
  const { user } = useAuth();

  const settingsGroups = [
    {
      title: 'Agency Profile',
      icon: Briefcase,
      items: [
        { label: 'Agency Name', value: 'Niorpixel Studio' },
        { label: 'Primary Contact', value: user?.email },
        { label: 'Growth Plan', value: 'Unlimited Enterprise' },
      ]
    },
    {
      title: 'Security & Access',
      icon: Shield,
      items: [
        { label: 'Your Role', value: user?.role },
        { label: 'Email Verified', value: 'Yes' },
        { label: 'Last Login', value: 'Today, 09:35 AM' },
      ]
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { label: 'Push Notifications', value: 'Enabled' },
        { label: 'Daily Digest', value: '8:00 AM' },
        { label: 'Client Alerts', value: 'Immediate' },
      ]
    }
  ];

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-light tracking-tight underline decoration-accent decoration-4 underline-offset-8">Settings</h1>
        <p className="text-light/50 mt-4">Manage your personal and agency preferences.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {settingsGroups.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 rounded-3xl glass-morphism"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-2xl bg-accent/10 text-accent">
                <group.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-light">{group.title}</h3>
            </div>

            <div className="space-y-6">
              {group.items.map((item) => (
                <div key={item.label} className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-white/5 last:border-0 last:pb-0">
                  <span className="text-sm text-light/50 font-medium">{item.label}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-light">{item.value}</span>
                    <button className="text-xs font-bold text-highlight hover:underline uppercase tracking-widest">Edit</button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-end pt-4">
        <button className="flex items-center gap-2 px-8 py-4 rounded-2xl accent-gradient text-white font-bold shadow-xl shadow-accent/30 hover:scale-[1.02] transition-all">
          <Save size={20} />
          Save Changes
        </button>
      </div>
    </div>
  );
}
