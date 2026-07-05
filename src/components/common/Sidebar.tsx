import Link from 'next/link';
import { Home, Users, ClipboardList, MessageCircle, Settings } from 'lucide-react';

const links = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: Home },
  { label: 'Doctors', href: '/admin/doctors', icon: Users },
  { label: 'Patients', href: '/admin/patients', icon: ClipboardList },
  { label: 'Appointments', href: '/admin/appointments', icon: ClipboardList },
  { label: 'Messages', href: '/admin/messages', icon: MessageCircle },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="hidden h-screen w-72 shrink-0 border-r border-white/10 bg-surface/95 p-6 text-white lg:block">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.24em] text-white/60">لوحة الإدارة</p>
        <h2 className="mt-3 text-xl font-semibold">Control Panel</h2>
      </div>
      <div className="space-y-2">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
