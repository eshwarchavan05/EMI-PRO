import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
import { formatCurrency } from '../utils/calculations';

const PAGE_SIZE = 12;

export function AmortizationTable({ schedule }) {
  const [page, setPage]       = useState(1);
  const [search, setSearch]   = useState('');
  const [sortKey, setSortKey] = useState('month');
  const [sortDir, setSortDir] = useState('asc');

  const filtered = useMemo(() => {
    let rows = [...schedule];
    if (search) {
      const q = parseInt(search);
      if (!isNaN(q)) rows = rows.filter(r => r.month === q);
    }
    rows.sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      return (a[sortKey] - b[sortKey]) * dir;
    });
    return rows;
  }, [schedule, search, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged      = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
    setPage(1);
  };

  const SortBtn = ({ k, label }) => (
    <button
      onClick={() => toggleSort(k)}
      className={`btn-sort ${sortKey === k ? 'text-zinc-900 dark:text-zinc-100' : ''}`}
    >
      {label}
      <ArrowUpDown className={`w-3 h-3 ${sortKey === k ? 'text-zinc-600' : 'text-zinc-300 dark:text-zinc-600'}`} />
    </button>
  );

  if (!schedule.length) return null;

  return (
    <div className="card overflow-hidden">
      <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div>
          <h3 className="section-title">Amortization schedule</h3>
          <p className="section-desc">{filtered.length} installments</p>
        </div>
        <input
          type="number"
          placeholder="Go to month"
          className="input-field w-full sm:w-36 py-1.5 text-xs"
          value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
        />
      </div>

      <div className="overflow-x-auto max-h-[480px] overflow-y-auto">
        <table className="data-table">
          <thead>
            <tr>
              {[
                { k: 'month', l: 'Month' },
                { k: 'emi', l: 'EMI' },
                { k: 'principalPaid', l: 'Principal' },
                { k: 'interestPaid', l: 'Interest' },
                { k: 'balance', l: 'Balance' },
              ].map(col => (
                <th key={col.k}>
                  <SortBtn k={col.k} label={col.l} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.map(row => (
              <tr key={row.month}>
                <td className="font-medium text-zinc-900 dark:text-zinc-100">{row.month}</td>
                <td className="text-zinc-900 dark:text-zinc-100">{formatCurrency(row.emi)}</td>
                <td>{formatCurrency(row.principalPaid)}</td>
                <td className="text-zinc-500 dark:text-zinc-500">{formatCurrency(row.interestPaid)}</td>
                <td className="text-zinc-500 dark:text-zinc-500">{formatCurrency(row.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-5 py-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-500">
        <span>Page {page} of {totalPages}</span>
        <div className="flex gap-0.5">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="btn-ghost disabled:opacity-30 p-1.5"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const actual = page <= 3 ? i + 1 : page >= totalPages - 2 ? totalPages - 4 + i : page - 2 + i;
            if (actual < 1 || actual > totalPages) return null;
            return (
              <button
                key={actual}
                onClick={() => setPage(actual)}
                className={page === actual ? 'btn-page-active' : 'btn-ghost'}
              >
                {actual}
              </button>
            );
          })}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="btn-ghost disabled:opacity-30 p-1.5"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
