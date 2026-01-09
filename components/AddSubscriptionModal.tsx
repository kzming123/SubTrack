
import React, { useState, useRef } from 'react';
import { X, Sparkles, Plus, Loader2, Check, AlertCircle, Image as ImageIcon, Upload, MailSearch, Trash2, ShieldCheck, Zap } from 'lucide-react';
import { Subscription, BillingCycle, Currency, SubStatus } from '../types';
import { discoverSubscriptions, parseSubscriptionFromImage } from '../services/geminiService';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (sub: Subscription) => void;
  existingToolNames: string[];
}

const AddSubscriptionModal: React.FC<ModalProps> = ({ isOpen, onClose, onAdd, existingToolNames }) => {
  const [activeMode, setActiveMode] = useState<'manual' | 'visual' | 'autosync'>('manual');
  const [isParsing, setIsParsing] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [detectedList, setDetectedList] = useState<Partial<Subscription>[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [manualForm, setManualForm] = useState<Partial<Subscription>>({
    name: '',
    price: 0,
    currency: Currency.USD,
    billingCycle: BillingCycle.MONTHLY,
    category: '',
    owner: 'Admin',
    status: SubStatus.ACTIVE,
    autoRenew: true,
    nextRenewal: new Date().toISOString().split('T')[0]
  });

  if (!isOpen) return null;

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSub: Subscription = {
      ...manualForm as Subscription,
      id: Math.random().toString(36).substr(2, 9)
    };
    onAdd(newSub);
    onClose();
  };

  const handleAuthorize = async () => {
    setIsParsing(true);
    // Simulate OAuth Delay
    await new Promise(r => setTimeout(r, 1500));
    setIsAuthorized(true);
    
    // Trigger Gemini Auto-Discovery
    try {
      const results = await discoverSubscriptions(existingToolNames);
      setDetectedList(results);
    } catch (err) {
      alert("Auto-discovery failed. Please try again.");
    } finally {
      setIsParsing(false);
    }
  };

  const importSelected = (item: Partial<Subscription>) => {
    const newSub: Subscription = {
      id: Math.random().toString(36).substr(2, 9),
      name: item.name || 'Unknown Tool',
      price: item.price || 0,
      currency: item.currency as Currency || Currency.USD,
      billingCycle: item.billingCycle as BillingCycle || BillingCycle.MONTHLY,
      category: item.category || 'General',
      nextRenewal: item.nextRenewal || new Date().toISOString().split('T')[0],
      owner: 'Admin',
      status: SubStatus.ACTIVE,
      autoRenew: true
    };
    onAdd(newSub);
    setDetectedList(detectedList.filter(d => d.name !== item.name));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsParsing(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = (reader.result as string).split(',')[1];
      const result = await parseSubscriptionFromImage(base64String, file.type);
      if (result) {
        setManualForm({ ...manualForm, ...result });
        setActiveMode('manual');
      }
      setIsParsing(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-6 border-b border-slate-100 shrink-0 bg-slate-50/50">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Add Subscription</h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Automated spend tracking</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-all border border-transparent hover:border-slate-200">
            <X size={20} className="text-slate-400" />
          </button>
        </div>

        <div className="flex border-b border-slate-100 shrink-0">
          {[
            { id: 'autosync', label: 'Auto-Sync', icon: <Zap size={14} /> },
            { id: 'visual', label: 'Screenshot', icon: <ImageIcon size={14} /> },
            { id: 'manual', label: 'Manual' },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => { setActiveMode(tab.id as any); setDetectedList([]); setIsAuthorized(false); }}
              className={`flex-1 py-4 text-xs font-bold transition-all flex items-center justify-center gap-2 border-b-2 ${activeMode === tab.id ? 'text-indigo-600 border-indigo-600 bg-indigo-50/30' : 'text-slate-400 border-transparent hover:text-slate-600 hover:bg-slate-50'}`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 overflow-y-auto min-h-[400px]">
          {activeMode === 'autosync' ? (
            <div className="space-y-6">
              {!isAuthorized ? (
                <div className="text-center py-8 px-4">
                  <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-bounce">
                    <Zap size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Magic Auto-Sync</h3>
                  <p className="text-sm text-slate-500 mb-8 max-w-xs mx-auto">Connect your business email. Gemini will scan for receipts and billing alerts to build your dashboard automatically.</p>
                  
                  <div className="space-y-3">
                    <button 
                      onClick={handleAuthorize}
                      disabled={isParsing}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl"
                    >
                      {isParsing ? <Loader2 className="animate-spin" size={20} /> : <img src="https://www.google.com/favicon.ico" className="w-4 h-4" />}
                      {isParsing ? 'Connecting...' : 'Authorize Google Workspace'}
                    </button>
                    <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 uppercase font-black tracking-widest">
                      <ShieldCheck size={12} />
                      Bank-level security & privacy
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <Check className="text-emerald-500" size={16} /> 
                      {detectedList.length} New Tools Found
                    </span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">LIVE SYNC ACTIVE</span>
                  </div>
                  {detectedList.map((item, idx) => (
                    <div key={idx} className="group flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all animate-in slide-in-from-bottom-2 duration-300" style={{ animationDelay: `${idx * 100}ms` }}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold text-sm">
                          {item.name?.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-900">{item.name}</div>
                          <div className="text-[10px] text-slate-500 font-medium">Billed: {item.nextRenewal}</div>
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-4">
                        <div className="text-sm font-black text-slate-900">${item.price}</div>
                        <button 
                          onClick={() => importSelected(item)}
                          className="bg-indigo-50 text-indigo-600 p-2 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {detectedList.length === 0 && !isParsing && (
                    <div className="text-center py-12">
                      <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full inline-flex mb-3">
                        <Check size={24} />
                      </div>
                      <p className="text-sm font-bold text-slate-900">Your dashboard is up to date!</p>
                      <p className="text-xs text-slate-500 mt-1">We'll notify you if we find any new tools.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : activeMode === 'visual' ? (
            <div className="space-y-4 text-center">
              <div className="p-12 border-2 border-dashed border-slate-200 rounded-[32px] bg-slate-50 hover:bg-slate-100 transition-all cursor-pointer group" onClick={() => fileInputRef.current?.click()}>
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
                {isParsing ? (
                  <div className="flex flex-col items-center gap-4">
                    <Loader2 className="animate-spin text-indigo-600" size={48} />
                    <div>
                      <p className="text-sm font-bold text-slate-900">Reading your receipt...</p>
                      <p className="text-xs text-slate-500 mt-1">AI vision extracting billing data</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-400 group-hover:scale-110 group-hover:text-indigo-600 transition-all">
                      <Upload size={32} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Upload Screenshot</p>
                      <p className="text-xs text-slate-500 mt-1">We detect price, name, and renewal date</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleManualSubmit} className="space-y-5 animate-in fade-in duration-300">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Tool Name</label>
                <input type="text" required value={manualForm.name} onChange={e => setManualForm({...manualForm, name: e.target.value})} className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm font-medium" placeholder="e.g. Notion" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Price</label>
                  <input type="number" step="0.01" required value={manualForm.price} onChange={e => setManualForm({...manualForm, price: parseFloat(e.target.value)})} className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm font-medium" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Currency</label>
                  <select value={manualForm.currency} onChange={e => setManualForm({...manualForm, currency: e.target.value as Currency})} className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm font-medium">
                    <option value={Currency.USD}>USD ($)</option>
                    <option value={Currency.EUR}>EUR (€)</option>
                    <option value={Currency.GBP}>GBP (£)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Next Renewal Date</label>
                <input type="date" required value={manualForm.nextRenewal} onChange={e => setManualForm({...manualForm, nextRenewal: e.target.value})} className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all text-sm font-medium" />
              </div>
              <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-slate-200 mt-2">Save Subscription</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddSubscriptionModal;
