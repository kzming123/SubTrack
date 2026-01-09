
import React from 'react';
import { MoreVertical, ExternalLink, User, AlertTriangle } from 'lucide-react';
import { Subscription, SubStatus } from '../types';

interface ListProps {
  subscriptions: Subscription[];
  onAdd: (sub: Subscription) => void;
  onUpdate: (sub: Subscription) => void;
}

const SubscriptionList: React.FC<ListProps> = ({ subscriptions, onUpdate }) => {
  const getStatusColor = (status: SubStatus) => {
    switch (status) {
      case SubStatus.ACTIVE: return 'bg-emerald-100 text-emerald-700';
      case SubStatus.TRIAL: return 'bg-blue-100 text-blue-700';
      case SubStatus.REVIEW: return 'bg-amber-100 text-amber-700';
      case SubStatus.CANCELLED: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Tool</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Cost</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Next Renewal</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Owner</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {subscriptions.map((sub) => (
              <tr key={sub.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                      {sub.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{sub.name}</div>
                      <div className="text-xs text-slate-500">{sub.category}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(sub.status)}`}>
                    {sub.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-bold text-slate-900">${sub.price}</div>
                  <div className="text-xs text-slate-500">{sub.billingCycle}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-slate-700">{new Date(sub.nextRenewal).toLocaleDateString()}</div>
                  {sub.autoRenew && <div className="text-[10px] text-indigo-500 font-bold uppercase tracking-tight">Auto-renews</div>}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <User size={14} className="text-slate-400" />
                    {sub.owner}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg">
                      <ExternalLink size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {subscriptions.length === 0 && (
        <div className="p-12 text-center">
          <div className="mx-auto w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle className="text-slate-400" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 mb-1">No subscriptions found</h3>
          <p className="text-xs text-slate-500">Get started by adding your first tool.</p>
        </div>
      )}
    </div>
  );
};

export default SubscriptionList;
