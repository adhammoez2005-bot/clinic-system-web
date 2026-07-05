import { adminQueue } from '@/data/adminData';

export default function AdminQueuePage() {
  return (
    <main className="space-y-8">
      <section>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">قائمة الانتظار</p>
            <h1 className="mt-3 text-4xl font-bold text-white">إدارة الدور</h1>
          </div>
          <button className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500">
            تحديث القائمة
          </button>
        </div>
      </section>
      <section className="grid gap-4">
        {adminQueue.map((item) => (
          <div key={item.name} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-white shadow-glow">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">{item.name}</h2>
                <p className="text-slate-300">{item.reason}</p>
              </div>
              <span className="rounded-full bg-primary/20 px-4 py-2 text-sm font-semibold text-primary">
                موقف #{item.position}
              </span>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
