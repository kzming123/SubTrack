
import React from 'react';
import { BookOpen, CheckCircle2, Clock, DollarSign, Rocket, Users, Target } from 'lucide-react';

const StrategyPanel: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-24">
      {/* 1. Positioning */}
      <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <Target className="text-indigo-600" size={28} />
          <h2 className="text-2xl font-bold">1. Product Positioning</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Ideal Customer</h3>
            <p className="text-slate-700 leading-relaxed">
              <strong>SMEs (5-50 employees)</strong>. Specifically Operations Managers, Office Managers, or Founders who are tired of surprise charges on the company card.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">The Core Pain</h3>
            <p className="text-slate-700 leading-relaxed italic">
              "We have 20 different tools, half our team left, we're still paying for their seats, and I just got charged $1,200 for a year of a tool we don't even use."
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-100">
          <div className="bg-indigo-50 p-6 rounded-2xl">
            <p className="text-indigo-900 font-bold text-lg mb-2">Tagline: Stop the SaaS Bleed.</p>
            <p className="text-indigo-700 text-sm italic">"The central source of truth for your team's software spend and ownership."</p>
          </div>
        </div>
      </section>

      {/* 2. MVP Scope */}
      <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <Rocket className="text-emerald-600" size={28} />
          <h2 className="text-2xl font-bold">2. MVP Scope (2-4 Weeks)</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-2">MVP (Now)</h3>
            <ul className="text-sm text-slate-600 space-y-2">
              <li className="flex gap-2"><CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" /> Manual entry dashboard</li>
              <li className="flex gap-2"><CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" /> 7/14/30 day email alerts</li>
              <li className="flex gap-2"><CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" /> Monthly spend report</li>
            </ul>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-2">V1 (Next)</h3>
            <ul className="text-sm text-slate-600 space-y-2">
              <li className="flex gap-2"><CheckCircle2 size={14} className="text-slate-400 shrink-0 mt-0.5" /> Gmail invoice scraping</li>
              <li className="flex gap-2"><CheckCircle2 size={14} className="text-slate-400 shrink-0 mt-0.5" /> Slack notifications</li>
              <li className="flex gap-2"><CheckCircle2 size={14} className="text-slate-400 shrink-0 mt-0.5" /> Multi-user teams</li>
            </ul>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-2">V2 (Future)</h3>
            <ul className="text-sm text-slate-600 space-y-2">
              <li className="flex gap-2"><CheckCircle2 size={14} className="text-slate-400 shrink-0 mt-0.5" /> Plaid/Bank integration</li>
              <li className="flex gap-2"><CheckCircle2 size={14} className="text-slate-400 shrink-0 mt-0.5" /> AI audit (duplicates)</li>
              <li className="flex gap-2"><CheckCircle2 size={14} className="text-slate-400 shrink-0 mt-0.5" /> Vendor negotiation bots</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Pricing */}
      <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <DollarSign className="text-amber-600" size={28} />
          <h2 className="text-2xl font-bold">3. Pricing Strategy</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-slate-200 p-6 rounded-2xl text-center">
            <h3 className="font-bold text-slate-500">Free</h3>
            <p className="text-3xl font-black my-4">$0</p>
            <p className="text-xs text-slate-500">Up to 5 subscriptions</p>
          </div>
          <div className="border-2 border-indigo-600 p-6 rounded-2xl text-center relative">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] px-2 py-1 rounded-full font-bold uppercase">Popular</span>
            <h3 className="font-bold text-indigo-600">Pro</h3>
            <p className="text-3xl font-black my-4">$19<span className="text-sm font-normal text-slate-400">/mo</span></p>
            <p className="text-xs text-slate-500">Unlimited subs + Email alerts</p>
          </div>
          <div className="border border-slate-200 p-6 rounded-2xl text-center">
            <h3 className="font-bold text-slate-500">Teams</h3>
            <p className="text-3xl font-black my-4">$49<span className="text-sm font-normal text-slate-400">/mo</span></p>
            <p className="text-xs text-slate-500">Multi-user + Slack + Approvals</p>
          </div>
        </div>
      </section>

      {/* 4. Build Roadmap */}
      <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <Clock className="text-rose-600" size={28} />
          <h2 className="text-2xl font-bold">4. The 4-Week Build Plan</h2>
        </div>
        <div className="space-y-6">
          {[
            { w: 'Week 1', t: 'Core Infra', d: 'Auth, DB Schema, Basic CRUD for subscriptions. Manual entry form.' },
            { w: 'Week 2', t: 'Dashboard & Reports', d: 'Visual spend metrics, monthly summaries, and currency conversion logic.' },
            { w: 'Week 3', t: 'Reminders Engine', d: 'Background workers for email alerts. Approval/Status toggle logic.' },
            { w: 'Week 4', t: 'Landing & Launch', d: 'One-page landing, Stripe integration, and first 10 direct outreach calls.' },
          ].map((item, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-slate-900 text-white rounded-full flex items-center justify-center text-xs font-bold">{idx + 1}</div>
                {idx < 3 && <div className="w-0.5 flex-1 bg-slate-100 my-1" />}
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{item.w}: {item.t}</h4>
                <p className="text-sm text-slate-500">{item.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. GTM Strategy */}
      <section className="bg-slate-900 text-white p-8 rounded-3xl">
        <div className="flex items-center gap-3 mb-6">
          <Users className="text-indigo-400" size={28} />
          <h2 className="text-2xl font-bold">5. Getting Your First 10 Customers</h2>
        </div>
        <div className="space-y-4 text-slate-300 text-sm">
          <p>1. <strong>LinkedIn Direct:</strong> Search for "Operations Manager" at 20-50 person tech companies.</p>
          <p>2. <strong>The Offer:</strong> "I built a tool to audit SaaS spend. Can I run a free audit for you to see if you have duplicate tools?"</p>
          <p>3. <strong>The Pitch:</strong> "I'll save you more in one month than the tool costs for a year."</p>
          <p>4. <strong>Validation:</strong> If they say "Can I add my other card?", they are ready to pay.</p>
        </div>
      </section>
    </div>
  );
};

export default StrategyPanel;
