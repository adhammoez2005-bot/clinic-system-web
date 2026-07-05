import * as React from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SearchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Search = React.forwardRef<HTMLInputElement, SearchProps>(({ className, label, ...props }, ref) => {
  return (
    <div className="space-y-2">
      {label ? <label className="text-sm font-semibold text-white">{label}</label> : null}
      <div className="relative">
        <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          ref={ref}
          type="search"
          className={cn(
            'w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-12 pr-4 text-white outline-none transition focus:border-primary focus:ring-1 focus:ring-primary/30',
            className,
          )}
          {...props}
        />
      </div>
    </div>
  );
});
Search.displayName = 'Search';
