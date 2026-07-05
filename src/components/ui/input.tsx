import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, type = 'text', ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label ? <label className="text-sm font-semibold text-white">{label}</label> : null}
        <input
          ref={ref}
          type={type}
          className={cn(
            'w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-primary focus:ring-1 focus:ring-primary/30',
            error ? 'border-rose-400' : '',
            className,
          )}
          {...props}
        />
        {error ? <p className="text-sm text-rose-400">{error}</p> : null}
      </div>
    );
  },
);
Input.displayName = 'Input';
