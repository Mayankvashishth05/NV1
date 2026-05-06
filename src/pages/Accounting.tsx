import { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  FileText,
  Download,
  Plus,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Transaction } from '../types';
import { motion } from 'motion/react';
import { clsx } from 'clsx';

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'INCOME', amount: 12500, category: 'Project Fee', description: 'TechFlow - Phase 1 Payment', date: '2024-05-01' },
  { id: '2', type: 'EXPENSE', amount: 450, category: 'Software', description: 'Adobe Creative Cloud', date: '2024-05-02' },
  { id: '3', type: 'INCOME', amount: 8000, category: 'Retainer', description: 'Cloud Nine - Monthly SEO', date: '2024-05-03' },
  { id: '4', type: 'EXPENSE', amount: 1200, category: 'Hardware', description: 'New Designer Monitor', date: '2024-05-04' },
  { id: '5', type: 'INCOME', amount: 5000, category: 'Consulting', description: 'Nexus Alpha Strategy', date: '2024-05-05' },
];

export default function Accounting() {
  const [transactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);

  const totalIncome = transactions.filter(t => t.type === 'INCOME').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'EXPENSE').reduce((acc, curr) => acc + curr.amount, 0);
  const netProfit = totalIncome - totalExpenses;

  const accountingStats = [
    { label: 'Total Revenue', value: `$${totalIncome.toLocaleString()}`, icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: 'Total Expenses', value: `$${totalExpenses.toLocaleString()}`, icon: TrendingDown, color: 'text-red-400', bg: 'bg-red-400/10' },
    { label: 'Net Profit', value: `$${netProfit.toLocaleString()}`, icon: DollarSign, color: 'text-highlight', bg: 'bg-highlight/10' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-light tracking-tight">Accounting</h1>
          <p className="text-light/50 mt-1">Track agency revenue, expenses, and invoices.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-light font-bold hover:bg-white/10 transition-colors">
            <Download size={18} />
            <span className="text-sm">Export Report</span>
          </button>
          <button className="flex items-center gap-2 px-6 py-3 rounded-2xl accent-gradient text-white font-bold shadow-lg shadow-accent/20">
            <Plus size={20} />
            <span>Add Transaction</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {accountingStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-3xl glass-morphism"
          >
            <div className={`inline-flex p-3 rounded-2xl ${stat.bg} ${stat.color} mb-4`}>
              <stat.icon size={24} />
            </div>
            <p className="text-light/40 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
            <p className="text-3xl font-bold text-light mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="p-6 rounded-3xl glass-morphism overflow-hidden">
        <h3 className="font-bold text-xl text-light mb-6">Recent Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10 text-light/30 text-xs font-bold uppercase tracking-widest">
                <th className="pb-4 px-4">Date</th>
                <th className="pb-4 px-4">Description</th>
                <th className="pb-4 px-4">Category</th>
                <th className="pb-4 px-4 text-right">Amount</th>
                <th className="pb-4 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {transactions.map((t) => (
                <tr key={t.id} className="group hover:bg-white/[0.02]">
                  <td className="py-4 px-4 text-sm text-light/60">{t.date}</td>
                  <td className="py-4 px-4">
                    <span className="text-sm font-semibold text-light">{t.description}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-light/40 border border-white/5">
                      {t.category}
                    </span>
                  </td>
                  <td className={clsx(
                    "py-4 px-4 text-sm font-bold text-right",
                    t.type === 'INCOME' ? "text-green-400" : "text-red-400"
                  )}>
                    {t.type === 'INCOME' ? '+' : '-'}${t.amount.toLocaleString()}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button className="p-2 text-light/20 hover:text-white rounded-lg">
                      <FileText size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
