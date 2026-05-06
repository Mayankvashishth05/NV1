import { useState } from 'react';
import { 
  BarChart3, 
  FileText, 
  TrendingUp, 
  Users, 
  CheckCircle,
  Download,
  Calendar,
  Filter,
  MessageSquare,
  MoreVertical
} from 'lucide-react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';

export default function Reports() {
  const [activeTab, setActiveTab] = useState<'DAILY' | 'PERFORMANCE' | 'CLIENTS'>('DAILY');

  const dailyReports = [
    { id: '1', user: 'Sami Designer', date: '2024-05-05', work: 'Finished TechFlow mockups and started LinkedIn assets.', status: 'APPROVED' },
    { id: '2', user: 'Alex Manager', date: '2024-05-05', work: 'Client meeting with Nexus Alpha, scheduled on-boarding.', status: 'PENDING' },
    { id: '3', user: 'Sami Designer', date: '2024-05-04', work: 'Internal brand guidelines update.', status: 'APPROVED' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light tracking-tight">Reports & Analytics</h1>
          <p className="text-light/50 mt-1">Deep dives into agency productivity and performance.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-light font-bold hover:bg-white/10 transition-colors">
          <Download size={18} />
          <span>Export All Data</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/10 w-fit">
        {[
          { id: 'DAILY', label: 'Daily Submissions', icon: MessageSquare },
          { id: 'PERFORMANCE', label: 'Team Performance', icon: TrendingUp },
          { id: 'CLIENTS', label: 'Client Activity', icon: Users },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={clsx(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all",
              activeTab === tab.id ? "bg-accent text-white shadow-lg shadow-accent/20" : "text-light/40 hover:text-light"
            )}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {activeTab === 'DAILY' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-3xl glass-morphism">
                <p className="text-xs font-bold text-light/40 uppercase tracking-widest mb-2">Today's Submission Rate</p>
                <p className="text-3xl font-bold text-light">92%</p>
                <div className="w-full bg-white/5 h-2 rounded-full mt-4 overflow-hidden">
                  <div className="bg-accent h-full w-[92%]" />
                </div>
              </div>
              <div className="p-6 rounded-3xl glass-morphism">
                <p className="text-xs font-bold text-light/40 uppercase tracking-widest mb-2">Approved Reports</p>
                <p className="text-3xl font-bold text-green-400">12</p>
              </div>
              <div className="p-6 rounded-3xl glass-morphism">
                <p className="text-xs font-bold text-light/40 uppercase tracking-widest mb-2">Pending Review</p>
                <p className="text-3xl font-bold text-yellow-500">2</p>
              </div>
            </div>

            <div className="p-6 rounded-3xl glass-morphism">
              <h3 className="font-bold text-xl text-light mb-6">Recent Daily Submissions</h3>
              <div className="space-y-4">
                {dailyReports.map((report) => (
                  <div key={report.id} className="p-5 rounded-2xl bg-white/5 border border-white/5 group hover:border-accent/30 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-sm">
                          {report.user.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-light">{report.user}</p>
                          <p className="text-[10px] text-light/40 font-bold uppercase">{report.date}</p>
                        </div>
                      </div>
                      <span className={clsx(
                        "px-3 py-1 rounded-full text-[10px] font-bold",
                        report.status === 'APPROVED' ? "bg-green-500/10 text-green-400" : "bg-yellow-500/10 text-yellow-500"
                      )}>
                        {report.status}
                      </span>
                    </div>
                    <p className="text-sm text-light/60 leading-relaxed italic">"{report.work}"</p>
                    <div className="flex justify-end mt-4 gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="px-3 py-1.5 rounded-lg bg-green-500/10 text-green-400 text-xs font-bold hover:bg-green-500/20">Approve</button>
                      <button className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-500 text-xs font-bold hover:bg-red-500/20">Reject</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'PERFORMANCE' && (
          <div className="p-20 flex flex-col items-center justify-center glass-morphism rounded-3xl">
            <TrendingUp size={64} className="text-accent/20 mb-4" />
            <h3 className="text-xl font-bold text-light">Analytics Engine Loading</h3>
            <p className="text-light/40 mt-2 text-center max-w-md">Our performance metrics module is aggregating data points for the current cycle. Check back shortly for visual task completion rates.</p>
          </div>
        )}
      </div>
    </div>
  );
}
