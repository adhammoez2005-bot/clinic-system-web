'use client';

import Link from 'next/link';
import { adminStats, adminAppointments, adminQueue, adminMessages } from '@/data/adminData';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { useLanguage } from '@/components/common/LanguageProvider';

export default function AdminDashboardPage() {
  const { t, language } = useLanguage();

  return (
    <main className="space-y-8">
      <Breadcrumbs items={[{ label: t('admin.title') }]} />

      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow text-white">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{t('admin.title')}</p>
            <h1 className="mt-3 text-4xl font-bold">{t('admin.welcome')}</h1>
            <p className="mt-3 max-w-2xl text-slate-300">{t('admin.description')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin/appointments" className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20">
              {t('admin.appointments')}
            </Link>
            <Link href="/admin/patients" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-600">
              {t('admin.patients')}
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {adminStats.map((item) => (
          <div key={item.label} className={`rounded-[2rem] border border-white/10 bg-white/5 p-6 text-white shadow-glow bg-gradient-to-br ${item.color}`}>
            <p className="text-sm text-slate-100/80">{item.label}</p>
            <h2 className="mt-4 text-4xl font-semibold">{item.value}</h2>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow text-white">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">{t('admin.upcoming')}</h2>
            <Link href="/admin/appointments" className="text-sm text-primary hover:text-indigo-300">
              {t('admin.viewAll')}
            </Link>
          </div>
          <div className="mt-6 space-y-4">
            {adminAppointments.map((appointment) => (
              <div key={appointment.patient} className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/30 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold">{appointment.patient}</p>
                  <p className="text-sm text-slate-400">{appointment.service} • {appointment.doctor}</p>
                </div>
                <div className="text-sm text-slate-300">
                  <p>{appointment.date}</p>
                  <p className="text-emerald-300">{appointment.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow text-white">
          <h2 className="text-2xl font-bold">{t('admin.queue')}</h2>
          <div className="mt-6 space-y-4">
            {adminQueue.map((item) => (
              <div key={item.name} className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{item.name}</p>
                  <span className="rounded-full bg-primary/20 px-3 py-1 text-sm text-primary">#{item.position}</span>
                </div>
                <p className="mt-2 text-sm text-slate-400">{item.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow text-white">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">{t('admin.messages')}</h2>
          <Link href="/admin/messages" className="text-sm text-primary hover:text-indigo-300">
            {t('admin.allMessages')}
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {adminMessages.map((message) => (
            <div key={message.subject} className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
              <div className="flex items-center justify-between">
                <p className="font-semibold">{message.from}</p>
                <span className="text-sm text-slate-400">{message.time}</span>
              </div>
              <p className="mt-2 text-sm text-slate-300">{message.subject}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
