import React from 'react';
import { ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row gap-8 items-start justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 rounded bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center">
                <span className="text-[8px] font-semibold text-white dark:text-zinc-900">EP</span>
              </div>
              <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">EMI Pro</span>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-500 leading-relaxed">
              Client-side loan planning tools. Your inputs and calculations never leave this device.
            </p>
          </div>

          <div className="text-sm text-zinc-500 dark:text-zinc-500 space-y-3">
            <div className="text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-600 mb-2">Contact</div>
            <div>Full Name: <span className="text-zinc-700 dark:text-zinc-300">ESHWAR</span></div>
            <div>Email: <span className="text-zinc-700 dark:text-zinc-300">eshwarchavan05@gmail.com</span></div>
            <a
              href="https://digitalheroesco.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 btn-secondary mt-1"
            >
              Built for Digital Heroes
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-400 dark:text-zinc-600">
          Built as part of the Digital Heroes Developer Trial Project.
        </div>
      </div>
    </footer>
  );
}
