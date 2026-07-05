import * as React from 'react';
import { Button } from '@/components/ui/button';

export interface ErrorStateProps {
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'Unable to load this content. Please refresh or try again later.',
  action,
}: ErrorStateProps) {
  return (
    <div className="rounded-3xl border border-rose-500/20 bg-rose-500/5 p-10 text-center text-slate-200">
      <p className="mb-3 text-sm uppercase tracking-[0.2em] text-rose-300">Error</p>
      <h3 className="mb-2 text-2xl font-semibold text-white">{title}</h3>
      <p className="max-w-xl mx-auto mb-6 text-sm leading-6 text-slate-300">{description}</p>
      {action ? (
        <Button onClick={action.onClick} variant="danger">
          {action.label}
        </Button>
      ) : null}
    </div>
  );
}
