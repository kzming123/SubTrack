
import React, { useState } from 'react';
import { BrainCircuit, Sparkles, Loader2, CheckCircle, Info } from 'lucide-react';
import { analyzeSaaSStack } from '../services/geminiService';
import { Subscription } from '../types';

interface AuditProps {
  subscriptions: Subscription[];
}

const AIAudit: React.FC<AuditProps> = ({ subscriptions }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const runAudit = async () => {
    setLoading(true);
    try {
      const auditResult = await analyzeSaaSStack(subscriptions);
      setResult(auditResult);
    } catch (e) {
      setResult("Unable to run audit. Please ensure you have a valid API Key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-2 rounded-lg">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">AI SaaS Audit</h2>
          </div>
          <p className="text-indigo-100 mb-6 max-w-lg">
            Our AI analyzes your current software stack to find duplicates, 
            recommend cheaper alternatives, and spot optimization opportunities.
          </p>
          <button 
            onClick={runAudit}
            disabled={loading}
            className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-50 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <BrainCircuit size={20} />}
            {loading ? 'Analyzing Stack...' : 'Run Savings Audit'}
          </button>
        </div>
        <div className="absolute right-[-20px] bottom-[-20px] text-white/5 pointer-events-none">
          <BrainCircuit size={240} />
        </div>
      </div>

      {result && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-indigo-600 font-bold">
            <CheckCircle size={20} />
            Optimization Results
          </div>
          <div className="prose prose-slate max-w-none">
            {result.split('\n').map((line, i) => (
              <p key={i} className="text-slate-600 mb-2">{line}</p>
            ))}
          </div>
        </div>
      )}

      {!result && !loading && (
        <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-12 text-center text-slate-400">
          <Info className="mx-auto mb-3" size={32} />
          <p className="text-sm font-medium">Click the button above to start your first intelligent audit.</p>
        </div>
      )}
    </div>
  );
};

export default AIAudit;
