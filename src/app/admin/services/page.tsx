import { adminServices } from '@/data/adminData';

export default function AdminServicesPage() {
  return (
    <main className="space-y-8">
      <section>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">قسم الخدمات</p>
            <h1 className="mt-3 text-4xl font-bold text-white">إدارة الخدمات</h1>
          </div>
          <button className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500">
            إضافة خدمة جديدة
          </button>
        </div>
      </section>
      <section className="grid gap-4">
        {adminServices.map((service) => (
          <div key={service.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-white shadow-glow">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">{service.title}</h2>
                <p className="mt-2 text-slate-300">{service.price}</p>
              </div>
              <span className={`rounded-full px-4 py-2 text-sm font-semibold ${service.availability === 'متاحة' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-rose-500/20 text-rose-200'}`}>
                {service.availability}
              </span>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
