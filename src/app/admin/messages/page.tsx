import { adminMessages } from '@/data/adminData';

export default function AdminMessagesPage() {
  return (
    <main className="space-y-8">
      <section>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">قسم الرسائل</p>
            <h1 className="mt-3 text-4xl font-bold text-white">إدارة التواصل</h1>
          </div>
          <button className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500">
            رسالة جديدة
          </button>
        </div>
      </section>
      <section className="grid gap-4">
        {adminMessages.map((message) => (
          <div key={message.from} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-white shadow-glow">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">{message.from}</h2>
                <p className="text-slate-300">{message.subject}</p>
              </div>
              <span className="text-sm text-slate-400">{message.time}</span>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
