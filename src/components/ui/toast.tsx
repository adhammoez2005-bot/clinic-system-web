'use client';

import * as React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastType = 'success' | 'info' | 'warning' | 'danger';

export interface ToastProps {
  type?: ToastType;
  title: string;
  description?: string;
  onClose: () => void;
}

const typeStyles: Record<ToastType, string> = {
  success: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-100',
  info: 'border-sky-500/20 bg-sky-500/10 text-sky-100',
  warning: 'border-amber-500/20 bg-amber-500/10 text-amber-100',
  danger: 'border-rose-500/20 bg-rose-500/10 text-rose-100',
};

const iconByType: Record<ToastType, React.ElementType> = {
  success: CheckCircle2,
  info: Info,
  warning: Info,
  danger: X,
};

export function Toast({ type = 'info', title, description, onClose }: ToastProps) {
  const Icon = iconByType[type];

  return (
    <div className={cn('max-w-md rounded-3xl border p-4 shadow-xl', typeStyles[type])}>
      <div className="flex items-start gap-3">
        <div className="mt-1">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-white">{title}</p>
          {description ? <p className="mt-1 text-sm text-slate-100">{description}</p> : null}
        </div>
        <button type="button" onClick={onClose} className="rounded-full p-2 text-slate-200 transition hover:bg-white/10">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
