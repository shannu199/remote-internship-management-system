
import React from 'react';
import { cn } from '../lib/utils';

interface TaskProgressBarProps {
  status: 'Pending' | 'In Progress' | 'Completed';
  className?: string;
}

export const TaskProgressBar = ({ status, className }: TaskProgressBarProps) => {
  const progress = {
    'Pending': 0,
    'In Progress': 50,
    'Completed': 100,
  }[status];

  const color = {
    'Pending': 'bg-zinc-300',
    'In Progress': 'bg-blue-500',
    'Completed': 'bg-emerald-500',
  }[status];

  return (
    <div className={cn("w-full", className)}>
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{status}</span>
        <span className="text-xs font-bold text-zinc-900">{progress}%</span>
      </div>
      <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden border border-zinc-200">
        <div 
          className={cn("h-full transition-all duration-500 ease-out", color)}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
