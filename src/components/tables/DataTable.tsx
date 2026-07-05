'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Search } from '@/components/ui/search';
import { Button } from '@/components/ui/button';

export interface DataColumn<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  className?: string;
}

export interface DataTableProps<T> {
  columns: DataColumn<T>[];
  data: T[];
  title?: string;
  description?: string;
  onAdd?: () => void;
  addLabel?: string;
}

export function DataTable<T>({ columns, data, title, description, onAdd, addLabel = 'Add' }: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredData = React.useMemo(
    () =>
      data.filter((row) =>
        columns.some((column) => {
          const value = typeof column.accessor === 'function' ? column.accessor(row) : (row[column.accessor] as unknown);
          return String(value).toLowerCase().includes(searchQuery.toLowerCase());
        }),
      ),
    [columns, data, searchQuery],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          {title ? <h1 className="text-3xl font-semibold text-white">{title}</h1> : null}
          {description ? <p className="mt-2 text-sm text-slate-400">{description}</p> : null}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Search value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search" />
          {onAdd ? (
            <Button type="button" onClick={onAdd} className="rounded-full px-5 py-3 text-sm font-semibold">
              {addLabel}
            </Button>
          ) : null}
        </div>
      </div>

      <div className="overflow-x-auto rounded-[2rem] border border-white/10 bg-white/5">
        <table className="min-w-full border-separate border-spacing-0 text-sm text-slate-300">
          <thead className="bg-white/5 text-xs uppercase tracking-[0.24em] text-slate-500">
            <tr>
              {columns.map((column, index) => (
                <th key={index} className={cn('px-4 py-3 text-left font-semibold text-white', column.className)}>
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-10 text-center text-sm text-slate-400">
                  لا توجد بيانات للعرض.
                </td>
              </tr>
            ) : (
              filteredData.map((row, rowIndex) => (
                <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white/5' : 'bg-transparent'}>
                  {columns.map((column, colIndex) => {
                    const value = typeof column.accessor === 'function' ? column.accessor(row) : (row[column.accessor] as React.ReactNode);
                    return (
                      <td key={colIndex} className={cn('px-4 py-4 align-top', column.className)}>
                        {value}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
