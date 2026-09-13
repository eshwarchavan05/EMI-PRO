import React from 'react';
import { IndianRupee, Percent, Clock } from 'lucide-react';
import { LOAN_PRESETS } from '../data/presets';
import { Tooltip } from './Tooltip';
import { TOOLTIPS } from '../data/presets';

export function EMICalculator({ emi: hook }) {
  const { amount, setAmount, rate, setRate, tenure, setTenure, tenureUnit, setTenureUnit, errors, validate } = hook;

  // buttons set known-good values, so clear any error left from typing
  const setValid = (field, setter) => (value) => { setter(value); validate(field, String(value)); };

  // switching 5 "years" to months should give 60, not 5 months
  const switchUnit = (u) => {
    if (u === tenureUnit) return;
    if (tenure > 0) {
      setTenure(u === 'months' ? Math.round(tenure * 12) : Math.round((tenure / 12) * 10) / 10);
    }
    setTenureUnit(u);
  };

  const handlePreset = (preset) => {
    setValid('amount', setAmount)(preset.amount);
    setValid('rate', setRate)(preset.rate);
    setValid('tenure', setTenure)(preset.tenure);
    setTenureUnit(preset.tenureUnit);
  };

  return (
    <div className="card p-5 sm:p-6 space-y-6">
      <div>
        <h2 className="section-title">Loan details</h2>
        <p className="section-desc">Values update results in real time.</p>
      </div>

      <div>
        <p className="label">Loan type</p>
        <div className="grid grid-cols-2 gap-2">
          {LOAN_PRESETS.map(p => (
            <button
              key={p.id}
              onClick={() => handlePreset(p)}
              className="preset-chip"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="label" htmlFor="loan-amount">
          <Tooltip content={TOOLTIPS.principal}>Principal amount</Tooltip>
        </label>
        <div className="relative">
          <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
          <input
            id="loan-amount"
            type="number"
            className={`input-field pl-8 ${errors.amount ? 'border-red-400 focus:ring-red-400' : ''}`}
            value={amount}
            onChange={e => { setAmount(parseFloat(e.target.value) || ''); validate('amount', e.target.value); }}
            placeholder="1,000,000"
            min="1"
          />
        </div>
        {errors.amount && <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.amount}</p>}
        <div className="flex flex-wrap gap-1.5 mt-2">
          {[100000, 500000, 1000000, 5000000].map(v => (
            <button
              key={v}
              onClick={() => setValid('amount', setAmount)(v)}
              className="btn-chip"
            >
              ₹{v >= 100000 ? `${v / 100000}L` : v}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="label" htmlFor="interest-rate">
          <Tooltip content={TOOLTIPS.interest}>Annual interest rate</Tooltip>
        </label>
        <div className="relative">
          <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
          <input
            id="interest-rate"
            type="number"
            className={`input-field pl-8 ${errors.rate ? 'border-red-400 focus:ring-red-400' : ''}`}
            value={rate}
            onChange={e => { const v = parseFloat(e.target.value); setRate(isNaN(v) ? '' : v); validate('rate', e.target.value); }}
            placeholder="10.5"
            min="0"
            max="50"
            step="0.1"
          />
        </div>
        {errors.rate && <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.rate}</p>}
      </div>

      <div>
        <label className="label" htmlFor="tenure">
          <Tooltip content={TOOLTIPS.tenure}>Tenure</Tooltip>
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
            <input
              id="tenure"
              type="number"
              className={`input-field pl-8 ${errors.tenure ? 'border-red-400 focus:ring-red-400' : ''}`}
              value={tenure}
              onChange={e => { setTenure(parseFloat(e.target.value) || ''); validate('tenure', e.target.value); }}
              placeholder="20"
              min="1"
            />
          </div>
          <div className="flex rounded-md overflow-hidden border border-zinc-300 dark:border-zinc-700">
            {['years', 'months'].map(u => (
              <button
                key={u}
                onClick={() => switchUnit(u)}
                className={tenureUnit === u ? 'btn-segment-active' : 'btn-segment'}
              >
                {u}
              </button>
            ))}
          </div>
        </div>
        {errors.tenure && <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.tenure}</p>}
      </div>
    </div>
  );
}
