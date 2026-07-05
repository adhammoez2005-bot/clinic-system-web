import * as React from 'react';
import { Button } from '@/components/ui/button';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({
  title = 'No items found',
  description = 'Try adjusting your filters or create a new item to get started.',
  action,
}: EmptyStateProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-slate-300">
      <p className="mb-3 text-sm uppercase tracking-[0.2em] text-slate-500">Nothing here yet</p>
      <h3 className="mb-2 text-2xl font-semibold text-white">{title}</h3>
      <p className="max-w-xl mx-auto mb-6 text-sm leading-6 text-slate-400">{description}</p>
      {action ? (
        <Button onClick={action.onClick} variant="secondary">
          {action.label}
        </Button>
      ) : null}
    </div>
  );
}
