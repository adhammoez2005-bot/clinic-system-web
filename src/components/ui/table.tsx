import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TableColumn<T> {
  header: string;
  accessor: keyof T | ((row: T) => React.ReactNode);
  className?: string;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  className?: string;
}

export function Table<T>({ columns, data, className }: TableProps<T>) {
  return (
    <div className={cn('overflow-hidden rounded-3xl border border-white/10 bg-white/5', className)}>
      <table className="min-w-full border-collapse text-left text-sm text-slate-300">
        <thead className="bg-white/5 text-xs uppercase tracking-[0.2em] text-slate-400">
          <tr>
            {columns.map((column, index) => (
              <th key={index} className={cn('px-4 py-3 font-medium', column.className)}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-sm text-slate-400">
                No records found.
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white/2' : 'bg-transparent'}>
                {columns.map((column, colIndex) => {
                  const cell =
                    typeof column.accessor === 'function'
                      ? column.accessor(row)
                      : (row[column.accessor] as React.ReactNode);
                  return (
                    <td key={colIndex} className={cn('px-4 py-4 align-top text-sm', column.className)}>
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
