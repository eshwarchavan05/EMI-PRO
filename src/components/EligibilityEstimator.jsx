import React, { useState, useMemo } from 'react';
import { AlertTriangle } from 'lucide-react';
import { calculateEligibility, formatCurrency } from '../utils/calculations';

export function EligibilityEstimator() {
  const [salary, setSalary]     = useState(80000);
  const [existing, setExisting] = useState(10000);
  const [rate, setRate]         = useState(10);
  const [years, setYears]       = useState(20);

  const result = useMemo(() => {
    if (!salary) return null;
    return calculateEligibility(salary, existing || 0, rate || 0, years || 20);
  }, [salary, existing, rate, years]);

  const dtiStatus = result
    ? result.dti < 30 ? 'Healthy'
    : result.dti < 50 ? 'Moderate'
    : 'High risk'
    : '';

  const dtiBarColor = result
    ? result.dti < 30 ? 'bg-zinc-700 dark:bg-zinc-300'
    : result.dti < 50 ? 'bg-zinc-500'
    : 'bg-zinc-400 dark:bg-zinc-500'
    : '';

  return (
    <div className="card p-5 sm:p-6 space-y-6">
      <div>
        <h2 className="section-title">Eligibility estimator</h2>
        <p className="section-desc">Rough estimate based on income and existing obligations.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Monthly salary (₹)</label>
          <input
            type="number"
            className="input-field"
            value={salary}
            onChange={e => setSalary(parseFloat(e.target.value) || 0)}
            min={1}
          />
          <p className="text-2xs text-zinc-400 mt-1.5">Gross take-home pay</p>
        </div>
        <div>
          <label className="label">Existing EMIs (₹/month)</label>
          <input
            type="number"
            className="input-field"
            value={existing}
            onChange={e => setExisting(parseFloat(e.target.value) || 0)}
            min={0}
          />
          <p className="text-2xs text-zinc-400 mt-1.5">Sum of all current loan payments</p>
        </div>
        <div>
          <label className="label">Expected rate (% p.a.)</label>
          <input type="number" className="input-field" value={rate} min={0} step="0.1"
            onChange={e => setRate(parseFloat(e.target.value) || 0)} />
        </div>
        <div>
          <label className="label">Tenure (years)</label>
          <input type="number" className="input-field" value={years} min={1} max={30}
            onChange={e => setYears(Math.min(30, parseInt(e.target.value, 10) || 0))} />
        </div>
      </div>

      {result && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="kpi-primary">
              <div className="kpi-label">Eligible loan</div>
              <div className="kpi-value">{formatCurrency(result.eligibleLoan)}</div>
              <div className="text-xs text-zinc-500 mt-1.5">at {rate}% · {years || 20} years</div>
            </div>
            <div className="kpi-secondary">
              <div className="kpi-label">Safe EMI limit</div>
              <div className="kpi-value">{formatCurrency(result.safeEMI)}</div>
              <div className="text-xs text-zinc-500 mt-1.5">50% of income</div>
            </div>
            <div className="kpi-secondary">
              <div className="kpi-label">Debt-to-income</div>
              <div className="kpi-value">{result.dti}%</div>
              <div className="text-xs text-zinc-500 mt-1.5">{dtiStatus}</div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-zinc-500 mb-2">
              <span>Debt-to-income ratio</span>
              <span className="font-mono">{result.dti}%</span>
            </div>
            <div className="h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-sm overflow-hidden">
              <div
                className={`h-full rounded-sm transition-[width] duration-200 ${dtiBarColor}`}
                style={{ width: `${Math.min(100, result.dti)}%` }}
              />
            </div>
            <div className="flex justify-between text-2xs text-zinc-400 mt-1.5">
              <span>0%</span>
              <span>30%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          {result.safeEMI <= 0 && (
            <div className="flex gap-2.5 p-3 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-700 dark:text-zinc-300">
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-zinc-500" />
              Existing EMIs exceed 50% of income. Additional borrowing may be difficult to obtain.
            </div>
          )}
        </>
      )}
    </div>
  );
}
