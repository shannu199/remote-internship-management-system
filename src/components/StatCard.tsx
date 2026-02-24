
import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  className?: string;
}

export const StatCard = ({ label, value, icon: Icon, trend, className }: StatCardProps) => {
  return (
    <div className={cn("bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm", className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500">{label}</p>
          <h3 className="text-2xl font-bold text-zinc-900 mt-1">{value}</h3>
          
          {trend && (
            <p className={cn(
              "text-xs mt-2 font-medium",
              trend.isPositive ? "text-emerald-600" : "text-red-600"
            )}>
              {trend.isPositive ? '+' : '-'}{trend.value} from last month
            </p>
          )}
        </div>
        
        <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-100">
          <Icon className="w-6 h-6 text-zinc-600" />
        </div>
      </div>
    </div>
  );
};
