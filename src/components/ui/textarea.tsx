import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label ? <label className="text-sm font-semibold text-white">{label}</label> : null}
        <textarea
          ref={ref}
          className={cn(
            'min-h-[140px] w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-primary focus:ring-1 focus:ring-primary/30',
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
Textarea.displayName = 'Textarea';
