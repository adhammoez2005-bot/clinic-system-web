import * as React from 'react';

export function Loading({ className }: { className?: string }) {
  return (
    <div className={className ?? 'flex items-center justify-center py-12'}>
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-primary"></div>
    </div>
  );
}
