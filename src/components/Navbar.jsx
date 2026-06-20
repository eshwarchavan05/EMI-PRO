import React from 'react';
import { Moon, Sun } from 'lucide-react';

export function Navbar({ dark, toggleTheme }) {
  return (
    <nav className="sticky top-0 z-40 w-full bg-white/95 dark:bg-zinc-950/95 border-b border-zinc-200 dark:border-zinc-800 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center">
            <span className="text-[10px] font-semibold text-white dark:text-zinc-900 tracking-tighter">EP</span>
          </div>
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
            EMI Pro
          </span>
        </a>

        <div className="flex items-center gap-2">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex btn-secondary text-xs"
          >
            Built for Digital Heroes
          </a>
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="btn-ghost w-8 h-8 p-0"
          >
            {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
