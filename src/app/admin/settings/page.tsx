import { adminSettings } from '@/data/adminData';

export default function AdminSettingsPage() {
  return (
    <main className="space-y-8">
      <section>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">الإعدادات</p>
            <h1 className="mt-3 text-4xl font-bold text-white">إعدادات لوحة الإدارة</h1>
          </div>
          <p className="text-slate-300">تحكم في إعدادات النظام والتشغيل الأساسية.</p>
        </div>
      </section>
      <section className="grid gap-4">
        {adminSettings.map((setting) => (
          <div key={setting.label} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-white shadow-glow">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold">{setting.label}</h2>
              </div>
              <span className={`rounded-full px-4 py-2 text-sm font-semibold ${setting.value ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/20 text-rose-200'}`}>
                {setting.value ? 'مُفعل' : 'مُعطل'}
              </span>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
