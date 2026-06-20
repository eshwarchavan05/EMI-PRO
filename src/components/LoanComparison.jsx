import React, { useState } from 'react';
import { Plus, Trash2, Check } from 'lucide-react';
import { calculateEMI, formatCurrency, toMonths } from '../utils/calculations';

const DEFAULT_LOAN = { amount: 1000000, rate: 10, tenure: 5, tenureUnit: 'years', label: '' };

export function LoanComparison() {
  const [loans, setLoans] = useState([
    { ...DEFAULT_LOAN, label: 'Option A', rate: 9.5 },
    { ...DEFAULT_LOAN, label: 'Option B', rate: 11.0 },
  ]);

  const addLoan = () => {
    if (loans.length < 3) {
      setLoans(prev => [...prev, { ...DEFAULT_LOAN, label: `Option ${String.fromCharCode(65 + prev.length)}` }]);
    }
  };

  const updateLoan = (i, field, val) => {
    setLoans(prev => prev.map((l, idx) => idx === i ? { ...l, [field]: val } : l));
  };

  const removeLoan = (i) => setLoans(prev => prev.filter((_, idx) => idx !== i));

  const results = loans.map(l => {
    const months = toMonths(l.tenure, l.tenureUnit);
    const emi    = calculateEMI(l.amount, l.rate, months);
    const total  = emi * months;
    const interest = total - l.amount;
    return { emi, total, interest, months };
  });

  const minTotal = Math.min(...results.map(r => r.total));

  const fields = [
    { key: 'amount', label: 'Principal (₹)', type: 'number', min: 1 },
    { key: 'rate',   label: 'Rate (%)',      type: 'number', min: 0.1, step: 0.1 },
    { key: 'tenure', label: 'Tenure',        type: 'number', min: 1 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="section-title">Compare loans</h2>
          <p className="section-desc">Side-by-side comparison of up to three offers.</p>
        </div>
        {loans.length < 3 && (
          <button onClick={addLoan} className="btn-secondary flex-shrink-0">
            <Plus className="w-3.5 h-3.5" /> Add option
          </button>
        )}
      </div>

      <div className={`grid gap-4 ${loans.length === 1 ? 'grid-cols-1' : loans.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'}`}>
        {loans.map((loan, i) => {
          const isBest = results[i].total === minTotal && loans.length > 1;
          return (
            <div
              key={i}
              className={`rounded-lg border p-4 sm:p-5 transition-colors ${
                isBest
                  ? 'border-zinc-900 dark:border-zinc-300 bg-zinc-50 dark:bg-zinc-900'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {loan.label || `Option ${i + 1}`}
                  </span>
                  {isBest && (
                    <span className="inline-flex items-center gap-1 text-2xs font-medium text-zinc-600 dark:text-zinc-400 uppercase tracking-wide">
                      <Check className="w-3 h-3" /> Lowest cost
                    </span>
                  )}
                </div>
                {loans.length > 1 && (
                  <button onClick={() => removeLoan(i)} className="btn-icon">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="space-y-3">
                {fields.map(f => (
                  <div key={f.key}>
                    <label className="label">{f.label}</label>
                    <input
                      type={f.type}
                      className="input-field py-1.5"
                      value={loan[f.key]}
                      onChange={e => updateLoan(i, f.key, parseFloat(e.target.value) || '')}
                      min={f.min}
                      step={f.step}
                    />
                  </div>
                ))}
                <div>
                  <label className="label">Unit</label>
                  <div className="flex rounded-md overflow-hidden border border-zinc-300 dark:border-zinc-700">
                    {['years', 'months'].map(u => (
                      <button
                        key={u}
                        onClick={() => updateLoan(i, 'tenureUnit', u)}
                        className={`flex-1 ${loan.tenureUnit === u ? 'btn-segment-active' : 'btn-segment'}`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {results[i].emi > 0 && (
                <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Monthly EMI</span>
                    <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">{formatCurrency(results[i].emi)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Total interest</span>
                    <span className="font-mono text-zinc-600 dark:text-zinc-400">{formatCurrency(results[i].interest)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500">Total cost</span>
                    <span className={`font-mono font-medium ${isBest ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-700 dark:text-zinc-300'}`}>
                      {formatCurrency(results[i].total)}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {loans.length > 1 && results.every(r => r.emi > 0) && (
        <div className="card-muted px-4 py-3 text-sm text-zinc-600 dark:text-zinc-400">
          Choosing the lowest-cost option saves{' '}
          <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
            {formatCurrency(Math.max(...results.map(r => r.total)) - minTotal)}
          </span>{' '}
          over the life of the loan.
        </div>
      )}
    </div>
  );
}
