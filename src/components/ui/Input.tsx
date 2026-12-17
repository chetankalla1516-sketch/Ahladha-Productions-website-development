import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helper, id, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-body font-medium text-white/90 tracking-tight"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'flex h-12 w-full rounded-md border border-white/20 bg-white/5 px-4 py-2 text-sm font-body text-white placeholder-white/30 transition-colors focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold disabled:opacity-50 disabled:pointer-events-none',
            error && 'border-red/50 focus:border-red focus:ring-red',
            className,
          )}
          aria-invalid={error ? 'true' : 'false'}
          {...props}
        />
        {error && (
          <p className="text-xs font-body text-red/80">{error}</p>
        )}
        {helper && !error && (
          <p className="text-xs font-body text-white/50">{helper}</p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helper?: string;
  rows?: number;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helper, id, rows = 5, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-body font-medium text-white/90 tracking-tight"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          className={cn(
            'min-h-[140px] w-full rounded-md border border-white/20 bg-white/5 px-4 py-2 text-sm font-body text-white placeholder-white/30 transition-colors focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold disabled:opacity-50 disabled:pointer-events-none',
            error && 'border-red/50 focus:border-red focus:ring-red',
            className,
          )}
          aria-invalid={error ? 'true' : 'false'}
          {...props}
        />
        {error && (
          <p className="text-xs font-body text-red/80">{error}</p>
        )}
        {helper && !error && (
          <p className="text-xs font-body text-white/50">{helper}</p>
        )}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, id, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-body font-medium text-white/90 tracking-tight"
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={inputId}
          className={cn(
            'flex h-12 w-full rounded-md border border-white/20 bg-white/5 px-4 py-2 text-sm font-body text-white transition-colors focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold disabled:opacity-50 disabled:pointer-events-none appearance-none',
            error && 'border-red/50 focus:border-red focus:ring-red',
            className,
          )}
          {...props}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {error && (
          <p className="text-xs font-body text-red/80">{error}</p>
        )}
      </div>
    );
  },
);

Select.displayName = 'Select';

export interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: React.ReactNode;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || props.name;
    return (
      <div className="flex items-start gap-3">
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className={cn(
            'w-5 h-5 rounded border-white/20 bg-white/5 text-gold focus:ring-gold focus:ring-1 transition-colors disabled:opacity-50 mt-0.5 shrink-0',
            error && 'border-red/50',
            className,
          )}
          aria-invalid={error ? 'true' : 'false'}
          {...props}
        />
        <label htmlFor={inputId} className="text-sm font-body text-white/90 leading-6 cursor-pointer select-none">
          {label}
        </label>
        {error && (
          <p className="text-xs font-body text-red/80 ml-8">{error}</p>
        )}
      </div>
    );
  },
);

Checkbox.displayName = 'Checkbox';
