
import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  CreditCard, 
  Target, 
  Settings, 
  Plus,
  BrainCircuit,
  LogOut,
  Bell
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import SubscriptionList from './components/SubscriptionList';
import StrategyPanel from './components/StrategyPanel';
import AIAudit from './components/AIAudit';
import AddSubscriptionModal from './components/AddSubscriptionModal';
import Login from './components/Login';
import { Subscription, SubStatus, BillingCycle, Currency } from './types';

const INITIAL_SUBS: Subscription[] = [
  {
    id: '1',
    name: 'Notion',
    price: 10,
    currency: Currency.USD,
    billingCycle: BillingCycle.MONTHLY,
    nextRenewal: '2024-06-15',
    owner: 'Sarah Chen',
    category: 'Productivity',
    status: SubStatus.ACTIVE,
    autoRenew: true
  },
  {
    id: '2',
    name: 'Adobe Creative Cloud',
    price: 599,
    currency: Currency.USD,
    billingCycle: BillingCycle.YEARLY,
    nextRenewal: '2024-11-20',
    owner: 'Mike Ross',
    category: 'Design',
    status: SubStatus.ACTIVE,
    autoRenew: true
  },
  {
    id: '3',
    name: 'Zoom',
    price: 14.99,
    currency: Currency.USD,
    billingCycle: BillingCycle.MONTHLY,
    nextRenewal: '2024-06-01',
    owner: 'Admin',
    category: 'Communication',
    status: SubStatus.REVIEW,
    autoRenew: false
  }
];

const App: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'subscriptions' | 'strategy' | 'ai-audit'>('dashboard');
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(INITIAL_SUBS);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = useMemo(() => {
    const monthlySpend = subscriptions.reduce((acc, sub) => {
      if (sub.status === SubStatus.CANCELLED) return acc;
      const amount = sub.billingCycle === BillingCycle.YEARLY ? sub.price / 12 : sub.price;
      return acc + amount;
    }, 0);

    return {
      totalMonthlySpend: Math.round(monthlySpend),
      upcomingRenewalsCount: subscriptions.filter(s => {
        const diff = new Date(s.nextRenewal).getTime() - new Date().getTime();
        return diff > 0 && diff < 30 * 24 * 60 * 60 * 1000;
      }).length,
      unassignedCount: subscriptions.filter(s => s.owner === 'Admin').length,
      totalActiveSubs: subscriptions.filter(s => s.status !== SubStatus.CANCELLED).length
    };
  }, [subscriptions]);

  const existingToolNames = useMemo(() => subscriptions.map(s => s.name), [subscriptions]);

  const handleAddSub = (newSub: Subscription) => {
    setSubscriptions(prev => [...prev, newSub]);
    setActiveTab('subscriptions');
  };

  const handleUpdateSub = (updated: Subscription) => {
    setSubscriptions(subscriptions.map(s => s.id === updated.id ? updated : s));
  };

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed inset-y-0">
        <div className="p-6">
          <div className="flex items-center gap-2 text-indigo-600 mb-8">
            <div className="p-1.5 bg-indigo-600 text-white rounded-lg">
              <CreditCard size={20} />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900">SubTrack</span>
          </div>
          
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <LayoutDashboard size={20} />
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('subscriptions')}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === 'subscriptions' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <CreditCard size={20} />
              Subscriptions
            </button>
            <button 
              onClick={() => setActiveTab('ai-audit')}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === 'ai-audit' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <BrainCircuit size={20} />
              AI SaaS Audit
            </button>
            
            <div className="pt-6 pb-2">
              <span className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Knowledge</span>
            </div>
            <button 
              onClick={() => setActiveTab('strategy')}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === 'strategy' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <Target size={20} />
              Founder Roadmap
            </button>
          </nav>
        </div>

        <div className="mt-auto p-6 space-y-4">
          <div className="bg-slate-900 rounded-2xl p-4 text-white shadow-xl shadow-slate-200">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Company Usage</p>
            <p className="text-sm font-bold mb-3">{subscriptions.length} / 25 tools</p>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mb-4">
              <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${(subscriptions.length / 25) * 100}%` }}></div>
            </div>
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded-xl text-xs font-bold transition-all">
              Manage Billing
            </button>
          </div>

          <button 
            onClick={() => setUser(null)}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 capitalize tracking-tight">
              {activeTab.replace('-', ' ')}
            </h1>
            <p className="text-slate-500 text-sm font-medium">Monitoring spend for <span className="text-indigo-600 font-bold">Acme Corp</span></p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button className="p-2.5 text-slate-400 hover:text-indigo-600 bg-white border border-slate-200 rounded-xl transition-all hover:shadow-md">
                <Bell size={20} />
              </button>
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              <Plus size={18} />
              Add Subscription
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-900">{user.name}</p>
                <p className="text-[10px] text-slate-500 font-medium">Ops Manager</p>
              </div>
              <img src={user.photo || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} className="w-10 h-10 rounded-xl border-2 border-white shadow-sm" alt="Profile" />
            </div>
          </div>
        </header>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeTab === 'dashboard' && <Dashboard stats={stats} subscriptions={subscriptions} />}
          {activeTab === 'subscriptions' && (
            <SubscriptionList 
              subscriptions={subscriptions} 
              onAdd={handleAddSub}
              onUpdate={handleUpdateSub}
            />
          )}
          {activeTab === 'strategy' && <StrategyPanel />}
          {activeTab === 'ai-audit' && <AIAudit subscriptions={subscriptions} />}
        </div>
      </main>

      <AddSubscriptionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddSub}
        existingToolNames={existingToolNames}
      />
    </div>
  );
};

export default App;
