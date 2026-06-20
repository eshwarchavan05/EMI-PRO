import React from 'react';
import { Trash2, RotateCcw } from 'lucide-react';
import { formatCurrency } from '../utils/calculations';

export function HistoryPanel({ history, onReuse, onDelete, onClear }) {
  if (history.length === 0) {
    return (
      <div className="card-muted p-10 text-center">
        <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">No saved calculations</p>
        <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-1">Save a result from the calculator to see it here.</p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
        <div>
          <h2 className="section-title">History</h2>
          <p className="section-desc">{history.length} saved calculation{history.length !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={onClear} className="btn-danger-ghost text-xs">
          Clear all
        </button>
      </div>

      <div className="divide-y divide-zinc-100 dark:divide-zinc-800 max-h-[420px] overflow-y-auto">
        {history.map(h => (
          <div key={h.id} className="px-5 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100 font-mono">{formatCurrency(h.amount)}</span>
                  <span className="text-zinc-400">·</span>
                  <span className="text-zinc-500">{h.rate}%</span>
                  <span className="text-zinc-400">·</span>
                  <span className="text-zinc-500">{h.tenure}{h.tenureUnit === 'years' ? 'y' : 'm'}</span>
                </div>
                <div className="flex items-center gap-4 mt-1.5 text-xs text-zinc-500">
                  <span>EMI <span className="font-mono text-zinc-700 dark:text-zinc-300">{formatCurrency(h.emi)}</span></span>
                  <span>Total <span className="font-mono">{formatCurrency(h.totalPay)}</span></span>
                </div>
                <div className="text-2xs text-zinc-400 mt-1.5">
                  {new Date(h.savedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              <div className="flex items-center gap-0.5 flex-shrink-0">
                <button onClick={() => onReuse(h)} className="btn-ghost p-1.5" title="Reuse">
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => onDelete(h.id)} className="btn-danger-ghost p-1.5" title="Delete">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
