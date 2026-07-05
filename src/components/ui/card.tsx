import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  footer?: React.ReactNode;
}

export function Card({ title, description, footer, className, children, ...props }: CardProps) {
  return (
    <div className={cn('rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.16)]', className)} {...props}>
      {title ? <div className="mb-4 text-lg font-semibold text-white">{title}</div> : null}
      {description ? <p className="mb-6 text-sm leading-6 text-slate-300">{description}</p> : null}
      {children}
      {footer ? <div className="mt-6 border-t border-white/10 pt-4 text-sm text-slate-400">{footer}</div> : null}
    </div>
  );
}
