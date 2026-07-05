import * as React from 'react';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface PaginationProps {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  const previous = () => onPageChange(Math.max(1, page - 1));
  const next = () => onPageChange(Math.min(pageCount, page + 1));

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={previous}
          disabled={page === 1}
          className={cn(
            'inline-flex h-10 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/80 px-3 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50',
          )}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={next}
          disabled={page === pageCount}
          className={cn(
            'inline-flex h-10 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/80 px-3 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50',
          )}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <p className="text-sm text-slate-400">
        Page <span className="font-semibold text-white">{page}</span> of <span className="font-semibold text-white">{pageCount}</span>
      </p>
    </div>
  );
}
