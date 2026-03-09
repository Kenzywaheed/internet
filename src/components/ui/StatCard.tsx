import { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  value: string;
  label: string;
  trend?: string;
  trendDirection?: 'up' | 'down';
  colorClass: string;
}

export function StatCard({
  icon,
  value,
  label,
  trend,
  trendDirection,
  colorClass
}: StatCardProps) {
  return (
    <div className="bg-must-surface border border-must-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div className={`p-3 rounded-xl ${colorClass}`}>
          {icon}
        </div>
        {trend && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
            trendDirection === 'up' 
              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
              : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
          }`}>
            {trend}
          </span>
        )}
      </div>
      <div className="mt-4">
        <h3 className="text-2xl font-bold text-must-text-primary">{value}</h3>
        <p className="text-sm text-must-text-secondary mt-1">{label}</p>
      </div>
    </div>
  );
}
