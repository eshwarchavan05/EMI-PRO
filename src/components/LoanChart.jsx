import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../utils/calculations';

const COLORS = ['#52525b', '#a1a1aa'];

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const p = payload[0];
    return (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-md px-3 py-2 text-xs">
        <p className="font-medium text-zinc-900 dark:text-zinc-100">{p.name}</p>
        <p className="text-zinc-600 dark:text-zinc-400 font-mono mt-0.5">{formatCurrency(p.value)}</p>
        <p className="text-zinc-400 dark:text-zinc-500 mt-0.5">{p.payload.percent}%</p>
      </div>
    );
  }
  return null;
}

export function LoanChart({ amount, totalInt }) {
  if (!amount || !totalInt) return null;
  const totalPay = amount + totalInt;
  const data = [
    { name: 'Principal', value: Math.round(amount), percent: ((amount / totalPay) * 100).toFixed(1) },
    { name: 'Interest', value: Math.round(totalInt), percent: ((totalInt / totalPay) * 100).toFixed(1) },
  ];

  return (
    <div className="card p-5">
      <h3 className="section-title mb-5">Cost breakdown</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={75}
              paddingAngle={1}
              dataKey="value"
              animationDuration={0}
              stroke="none"
            >
              {data.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        <div className="space-y-3">
          {data.map((d, i) => (
            <div key={d.name} className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
              <div className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-sm flex-shrink-0" style={{ background: COLORS[i] }} />
                <span className="text-sm text-zinc-600 dark:text-zinc-400">{d.name}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-mono font-medium text-zinc-900 dark:text-zinc-100">{formatCurrency(d.value)}</div>
                <div className="text-2xs text-zinc-400">{d.percent}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
