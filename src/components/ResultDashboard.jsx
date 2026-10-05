import React, { useState } from 'react';
import { Copy, Check, Share2, Bookmark } from 'lucide-react';
import { formatCurrency, addMonths, formatDate } from '../utils/calculations';
import { Tooltip } from './Tooltip';
import { TOOLTIPS } from '../data/presets';

function KPICard({ label, value, sub, variant = 'secondary', tooltip }) {
  const cls = variant === 'primary' ? 'kpi-primary' : 'kpi-secondary';
  return (
    <div className={cls}>
      <div className="kpi-label">
        {tooltip ? <Tooltip content={tooltip}>{label}</Tooltip> : label}
      </div>
      <div className="kpi-value">{value}</div>
      {sub && <div className="text-xs text-zinc-500 dark:text-zinc-500 mt-1.5">{sub}</div>}
    </div>
  );
}

export function ResultDashboard({ emi, totalInt, totalPay, amount, tenureMonths, onSave }) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const handleCopy = () => {
    const text = `EMI Pro Results\nMonthly EMI: ${formatCurrency(emi)}\nTotal Interest: ${formatCurrency(totalInt)}\nTotal Payment: ${formatCurrency(totalPay)}`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  const handleShare = () => {
    const text = `Loan Summary (EMI Pro)\nEMI: ${formatCurrency(emi)}/month\nInterest: ${formatCurrency(totalInt)}\nTotal: ${formatCurrency(totalPay)}\n\n${window.location.href}`;
    if (navigator.share) {
      // rejects with AbortError when the user just closes the share sheet
      navigator.share({ title: 'EMI Pro Results', text }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(text).then(() => {
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }).catch(() => {});
    }
  };

  if (!emi) {
    return (
      <div className="card-muted p-10 flex items-center justify-center text-center min-h-[200px]">
        <div>
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">No results yet</p>
          <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-1">Enter loan details to see your repayment summary.</p>
        </div>
      </div>
    );
  }

  const intPercent = ((totalInt / totalPay) * 100).toFixed(1);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="section-title">Repayment summary</h2>
        <p className="section-desc">Based on your current inputs.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <KPICard
          label="Monthly EMI"
          value={formatCurrency(emi)}
          sub={`${tenureMonths} installments · last in ${formatDate(addMonths(new Date(), tenureMonths))}`}
          variant="primary"
          tooltip={TOOLTIPS.emi}
        />
        <KPICard
          label="Total interest"
          value={formatCurrency(totalInt)}
          sub={`${intPercent}% of total cost`}
        />
        <KPICard
          label="Total payment"
          value={formatCurrency(totalPay)}
          sub={`Principal ${formatCurrency(amount)}`}
        />
      </div>

      <div className="flex gap-2 flex-wrap pt-1">
        <button onClick={handleCopy} className="btn-secondary">
          {copied ? <Check className="w-3.5 h-3.5 text-zinc-600" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
        <button onClick={handleShare} className="btn-secondary">
          {shared ? <Check className="w-3.5 h-3.5 text-zinc-600" /> : <Share2 className="w-3.5 h-3.5" />}
          {shared ? 'Copied link' : 'Share'}
        </button>
        <button onClick={onSave} className="btn-secondary">
          <Bookmark className="w-3.5 h-3.5" />
          Save
        </button>
      </div>
    </div>
  );
}
