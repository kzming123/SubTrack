
import React, { useState } from 'react';
import { CreditCard, ArrowRight, ShieldCheck, Mail, Lock, Loader2, Sparkles } from 'lucide-react';

interface LoginProps {
  onLogin: (user: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulating Firebase Auth Delay
    setTimeout(() => {
      onLogin({ email, name: email.split('@')[0], photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix' });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col lg:flex-row">
      {/* Left Side: Branding & Value Prop */}
      <div className="hidden lg:flex lg:w-1/2 p-12 flex-col justify-between bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2029&auto=format&fit=crop')] bg-cover relative">
        <div className="absolute inset-0 bg-indigo-900/80 backdrop-blur-sm"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 text-white mb-12">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
              <CreditCard size={32} />
            </div>
            <span className="text-2xl font-bold tracking-tight">SubTrack</span>
          </div>
          
          <h1 className="text-5xl font-black text-white leading-tight mb-6">
            Stop the <span className="text-indigo-300">SaaS Bleed</span> <br />in your company.
          </h1>
          <p className="text-xl text-indigo-100 max-w-md leading-relaxed">
            The #1 subscription management tool for SMEs to track spend, manage owners, and automate renewals.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
            <p className="text-3xl font-bold text-white mb-1">24%</p>
            <p className="text-xs text-indigo-200 uppercase font-black tracking-widest">Average Monthly Savings</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
            <p className="text-3xl font-bold text-white mb-1">0</p>
            <p className="text-xs text-indigo-200 uppercase font-black tracking-widest">Missed Renewal Deadlines</p>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-extrabold text-slate-900">Welcome back</h2>
            <p className="mt-2 text-slate-500">Sign in to manage your team's software stack.</p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={() => onLogin({ name: 'Admin User', email: 'admin@acme.com' })}
              className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 px-4 py-3.5 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm active:scale-95"
            >
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
              Sign in with Google Workspace
            </button>
            
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-4 text-slate-400 text-xs font-bold uppercase tracking-widest">or email</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="email" required value={email} onChange={e => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm font-medium"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="password" required value={password} onChange={e => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm font-medium"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between px-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                  <span className="text-xs text-slate-500 group-hover:text-slate-700">Remember me</span>
                </label>
                <a href="#" className="text-xs font-bold text-indigo-600 hover:text-indigo-700">Forgot password?</a>
              </div>

              <button 
                type="submit" disabled={loading}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <ArrowRight size={20} />}
                {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
              </button>
            </form>
          </div>

          <div className="pt-6 text-center">
            <p className="text-sm text-slate-500">
              New to SubTrack? <a href="#" className="text-indigo-600 font-bold hover:underline">Start a 14-day free trial</a>
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 pt-8 text-slate-400">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-tighter">
              <ShieldCheck size={14} />
              SOC2 Compliant
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-tighter">
              <Sparkles size={14} />
              AI Powered Insights
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
