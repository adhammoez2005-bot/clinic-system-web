'use client';

import * as React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ModalProps {
  open: boolean;
  title?: string;
  description?: string;
  onClose: () => void;
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

export function Modal({ open, title, description, onClose, footer, children }: ModalProps) {
  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-8 text-white transition-opacity',
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
      )}
      aria-hidden={!open}
    >
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-2xl rounded-[2rem] border border-white/10 bg-[#081023] px-8 py-10 shadow-2xl backdrop-blur-xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>
        {title ? <h2 className="mb-2 text-2xl font-semibold text-white">{title}</h2> : null}
        {description ? <p className="mb-6 text-sm leading-6 text-slate-300">{description}</p> : null}
        <div className="space-y-6">{children}</div>
        {footer ? <div className="mt-8 border-t border-white/10 pt-5">{footer}</div> : null}
      </div>
    </div>
  );
}
