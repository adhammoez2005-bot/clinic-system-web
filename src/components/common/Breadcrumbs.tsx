import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { BreadcrumbItem } from '@/types';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="mb-6 flex flex-wrap items-center gap-3 text-sm text-slate-400">
      {items.map((item, index) => (
        <span key={item.label} className="inline-flex items-center gap-2">
          {index > 0 && <ChevronLeft className="h-4 w-4 text-slate-500" />}
          {item.href ? (
            <Link href={item.href} className="text-slate-300 hover:text-white">
              {item.label}
            </Link>
          ) : (
            <span className="text-white">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
