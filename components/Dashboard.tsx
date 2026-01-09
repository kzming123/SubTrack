
import React from 'react';
import { TrendingUp, Calendar, User, Wallet, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { DashboardStats, Subscription, SubStatus } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface DashboardProps {
  stats: DashboardStats;
  subscriptions: Subscription[];
}

const Dashboard: React.FC<DashboardProps> = ({ stats, subscriptions }) => {
  const chartData = [
    { name: 'Jan', amount: 450 },
    { name: 'Feb', amount: 520 },
    { name: 'Mar', amount: 480 },
    { name: 'Apr', amount: 610 },
    { name: 'May', amount: stats.totalMonthlySpend },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
              <Wallet size={20} />
            </div>
            <span className="flex items-center text-emerald-600 text-[10px] font-black uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded-lg">
              <TrendingUp size={12} className="mr-1" />
              Optimal
            </span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Monthly Burn</p>
          <div className="flex items-baseline gap-1">
            <p className="text-3xl font-black text-slate-900">${stats.totalMonthlySpend}</p>
            <p className="text-xs text-slate-400 font-bold">/mo</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
              <Calendar size={20} />
            </div>
            <button className="text-[10px] font-black text-indigo-600 hover:underline">VIEW ALL</button>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Next 30 Days</p>
          <p className="text-3xl font-black text-slate-900">{stats.upcomingRenewalsCount} Renewals</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
              <User size={20} />
            </div>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Unassigned Tools</p>
          <p className="text-3xl font-black text-slate-900">{stats.unassignedCount}</p>
        </div>

        <div className="bg-indigo-600 p-6 rounded-3xl shadow-lg shadow-indigo-100 text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck size={20} className="text-indigo-200" />
              <p className="text-[10px] font-black text-indigo-200 uppercase tracking-widest">Health Score</p>
            </div>
            <p className="text-3xl font-black mb-1">84%</p>
            <p className="text-[10px] font-bold text-indigo-100">Excellent Visibility</p>
          </div>
          <div className="absolute right-[-10px] bottom-[-10px] text-white/10">
            <TrendingUp size={100} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Spend Analytics</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 text-xs font-bold text-slate-500 bg-slate-50 rounded-lg">6 Months</button>
              <button className="px-3 py-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 rounded-lg border border-indigo-100">Yearly</button>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px'}}
                />
                <Bar dataKey="amount" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 tracking-tight mb-8">Distribution</h3>
          <div className="space-y-6">
            {[
              { name: 'Productivity', percent: 45, color: 'bg-indigo-500', total: '$412' },
              { name: 'Design', percent: 30, color: 'bg-rose-500', total: '$280' },
              { name: 'Engineering', percent: 15, color: 'bg-emerald-500', total: '$140' },
              { name: 'Other', percent: 10, color: 'bg-slate-400', total: '$90' },
            ].map(cat => (
              <div key={cat.name}>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-slate-900 font-black uppercase tracking-widest">{cat.name}</span>
                  <span className="text-slate-500 font-bold">{cat.total} ({cat.percent}%)</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div className={`${cat.color} h-full rounded-full transition-all duration-1000`} style={{width: `${cat.percent}%`}} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Quick Tip</p>
            <p className="text-xs text-slate-600 font-medium">Your design spend is 12% higher than similar companies in your sector.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
