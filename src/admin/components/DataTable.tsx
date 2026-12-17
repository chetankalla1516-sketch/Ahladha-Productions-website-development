import * as React from 'react';
import { cn } from '@/lib/utils';

export interface DataTableProps<T> {
  columns: { key: string; label: string; render?: (val: any, row: T) => React.ReactNode }[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
  rowKey?: keyof T & string;
  className?: string;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  loading,
  emptyMessage = 'No records found.',
  rowKey = 'id',
  className,
}: DataTableProps<T>) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-white/60">
        <div className="w-10 h-10 rounded-full border border-white/10 border-t-gold animate-spin mb-3"></div>
        <p className="text-sm">Loading…</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-white/60">
        <p className="text-sm">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={cn('rounded-xl border border-white/10 bg-charcoal/30 overflow-hidden', className)}>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-5 py-4 border-b border-white/10 bg-charcoal/50 text-xs font-body font-medium text-white/50 uppercase tracking-wider"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {data.map((row) => (
            <tr key={row[rowKey]} className="hover:bg-white/5 transition-colors">
              {columns.map((col) => (
                <td key={col.key} className="px-5 py-4 border-b border-white/10 text-sm text-white/80">
                  {col.render ? col.render(col.key === 'id' ? row[col.key] : row[col.key], row) : String(row[col.key] ?? '-')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface DataCardProps {
  title: string;
  value: React.ReactNode;
  subtitle?: string;
  icon?: React.ReactNode;
  color?: 'white' | 'gold';
}

export function DataCard({
  title,
  value,
  subtitle,
  icon,
  color = 'white',
}: DataCardProps) {
  const textColor = color === 'gold' ? 'text-gold' : 'text-white';
  return (
    <div className="p-6 rounded-xl border border-white/10 bg-white/5">
      {icon && <div className={`w-10 h-10 rounded-lg ${color === 'gold' ? 'bg-gold/10' : 'bg-white/5'} flex items-center justify-center mb-4 ${textColor.replace('text-', '')}`}>{icon}</div>}
      <div className="text-xs font-body font-medium {textColor}/60 uppercase tracking-wider mb-1">{title}</div>
      <div className="text-2xl font-display font-bold {textColor}">{value}</div>
      {subtitle && <div className="text-xs {textColor}/50 mt-1">{subtitle}</div>}
    </div>
  );
}
