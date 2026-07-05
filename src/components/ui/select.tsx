import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { label: string; value: string }[];
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, options, error, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label ? <label className="text-sm font-semibold text-white">{label}</label> : null}
        <select
          ref={ref}
          className={cn(
            'w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-primary focus:ring-1 focus:ring-primary/30',
            error ? 'border-rose-400' : '',
            className,
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-[#020617] text-white">
              {option.label}
            </option>
          ))}
        </select>
        {error ? <p className="text-sm text-rose-400">{error}</p> : null}
      </div>
    );
  },
);
Select.displayName = 'Select';
