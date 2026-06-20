import React, { useState, useMemo } from 'react';
import { calculatePrepayment, formatCurrency, addMonths, formatDate } from '../utils/calculations';

export function PrepaymentCalculator({ principal, annualRate, tenureMonths }) {
  const [extraPayment, setExtraPayment] = useState(100000);
  const [prepayMonth, setPrepayMonth]   = useState(12);

  const result = useMemo(() => {
    if (!principal || !annualRate || !tenureMonths || !extraPayment || prepayMonth < 1) return null;
    return calculatePrepayment(principal, annualRate, tenureMonths, extraPayment, prepayMonth);
  }, [principal, annualRate, tenureMonths, extraPayment, prepayMonth]);

  const closureDate = result ? formatDate(addMonths(new Date(), result.newMonths)) : null;
  const originalDate = formatDate(addMonths(new Date(), tenureMonths));

  return (
    <div className="card p-5 sm:p-6 space-y-6">
      <div>
        <h2 className="section-title">Prepayment simulator</h2>
        <p className="section-desc">Model the impact of a lump-sum payment on your loan.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Extra payment (₹)</label>
          <input
            type="number"
            className="input-field"
            value={extraPayment}
            onChange={e => setExtraPayment(parseFloat(e.target.value) || 0)}
            min={1}
          />
        </div>
        <div>
          <label className="label">Payment month</label>
          <input
            type="number"
            className="input-field"
            value={prepayMonth}
            onChange={e => setPrepayMonth(Math.min(tenureMonths, Math.max(1, parseInt(e.target.value) || 1)))}
            min={1}
            max={tenureMonths}
          />
        </div>
      </div>

      {result && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="kpi-primary">
            <div className="kpi-label">Months saved</div>
            <div className="kpi-value">{result.monthsSaved}</div>
          </div>
          <div className="kpi-secondary">
            <div className="kpi-label">Interest saved</div>
            <div className="kpi-value">{formatCurrency(result.interestSaved)}</div>
          </div>
          <div className="kpi-secondary">
            <div className="kpi-label">New closure date</div>
            <div className="text-base font-medium text-zinc-900 dark:text-zinc-100 mt-1">{closureDate}</div>
            <div className="text-xs text-zinc-400 line-through mt-1">{originalDate}</div>
          </div>
        </div>
      )}

      {!principal && (
        <p className="text-sm text-zinc-500 dark:text-zinc-500 py-4 border-t border-zinc-200 dark:border-zinc-800">
          Enter loan details in the calculator tab to run a prepayment simulation.
        </p>
      )}
    </div>
  );
}
