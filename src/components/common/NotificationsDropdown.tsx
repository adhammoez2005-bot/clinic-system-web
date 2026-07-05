'use client';

import { Bell, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Notification } from '@/types';

const notifications: Notification[] = [
  { id: 'n1', title: 'حجز جديد', description: 'تم استلام طلب حجز جديد.', time: 'الآن', unread: true },
  { id: 'n2', title: 'رسالة من مريض', description: 'تم إرسال رسالة جديدة من محمد.', time: 'منذ 10 دقائق', unread: false },
];

export function NotificationsDropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-flex text-left">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100 transition hover:bg-white/10"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
      </button>

      {open ? (
        <div className="absolute right-0 mt-3 w-80 rounded-3xl border border-white/10 bg-surface/95 p-4 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">الإشعارات</h3>
            <button type="button" className="text-sm text-slate-400" onClick={() => setOpen(false)}>
              إغلاق
            </button>
          </div>
          <div className="space-y-3">
            {notifications.map((note) => (
              <div key={note.id} className="rounded-3xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{note.title}</p>
                    <p className="text-xs text-slate-400">{note.time}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-300">{note.description}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
