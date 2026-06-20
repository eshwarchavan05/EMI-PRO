import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { calculateEMI, formatCurrency, toMonths } from '../utils/calculations';

export function RateSimulator({ amount, tenure, tenureUnit }) {
  const [rate, setRate] = useState(10);
  const months = toMonths(tenure || 5, tenureUnit || 'years');
  const emi = calculateEMI(amount || 1000000, rate, months);

  const data = [];
  for (let r = 5; r <= 20; r += 0.5) {
    data.push({
      rate: r,
      emi: Math.round(calculateEMI(amount || 1000000, r, months)),
    });
  }

  return (
    <div className="card p-5 sm:p-6 space-y-6">
      <div>
        <h2 className="section-title">Rate impact</h2>
        <p className="section-desc">See how interest rate changes affect your monthly payment.</p>
      </div>

      <div>
        <div className="flex justify-between items-baseline mb-3">
          <label className="label mb-0">Interest rate</label>
          <span className="text-xl font-mono font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">{rate}%</span>
        </div>
        <input
          type="range"
          min="5"
          max="20"
          step="0.5"
          value={rate}
          onChange={e => setRate(parseFloat(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-2xs text-zinc-400 mt-1.5">
          <span>5%</span>
          <span>20%</span>
        </div>
      </div>

      <div className="kpi-primary">
        <div className="kpi-label">Monthly EMI at {rate}%</div>
        <div className="kpi-value">{formatCurrency(emi)}</div>
      </div>

      <div className="h-44 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" className="dark:opacity-20" />
            <XAxis
              dataKey="rate"
              tick={{ fontSize: 10, fill: '#a1a1aa' }}
              tickFormatter={v => `${v}%`}
              axisLine={{ stroke: '#e4e4e7' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: '#a1a1aa' }}
              tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`}
              axisLine={false}
              tickLine={false}
              width={48}
            />
            <Tooltip
              formatter={(v) => [formatCurrency(v), 'EMI']}
              labelFormatter={l => `Rate: ${l}%`}
              contentStyle={{
                background: 'var(--tw-bg-opacity, 1)',
                border: '1px solid #e4e4e7',
                borderRadius: '6px',
                fontSize: '12px',
                padding: '8px 12px',
              }}
            />
            <Line
              type="monotone"
              dataKey="emi"
              stroke="#52525b"
              strokeWidth={1.5}
              dot={false}
              activeDot={{ r: 3, fill: '#52525b', strokeWidth: 0 }}
              animationDuration={0}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
