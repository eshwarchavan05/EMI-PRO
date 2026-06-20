import React from 'react';
import { HelpCircle } from 'lucide-react';

export function Tooltip({ content, children }) {
  return (
    <span className="group relative inline-flex items-center gap-1 cursor-help">
      {children}
      <HelpCircle className="w-3 h-3 text-zinc-400 dark:text-zinc-600" />
      <span className="tooltip-box" role="tooltip">{content}</span>
    </span>
  );
}
