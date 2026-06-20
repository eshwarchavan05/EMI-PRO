import React from 'react';

export function Hero({ onStart }) {
  return (
    <section className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="max-w-2xl">
          <p className="text-2xs font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-500 mb-3">
            Loan planning
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight leading-snug">
            Model repayments with confidence
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-lg">
            Calculate EMIs, compare offers, and stress-test rates.
            All processing happens locally in your browser.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <button onClick={onStart} className="btn-primary">
              Open calculator
            </button>
            <span className="text-xs text-zinc-400 dark:text-zinc-600 hidden sm:inline">
            No sign-up required • Works entirely in your browser
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
