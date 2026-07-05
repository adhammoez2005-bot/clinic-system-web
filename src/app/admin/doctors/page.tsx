import { adminDoctors } from '@/data/adminData';

export default function AdminDoctorsPage() {
  return (
    <main className="space-y-8">
      <section>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">قسم الأطباء</p>
            <h1 className="mt-3 text-4xl font-bold text-white">إدارة الأطباء</h1>
          </div>
          <button className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500">
            إضافة طبيب جديد
          </button>
        </div>
      </section>
      <section className="grid gap-4">
        {adminDoctors.map((doctor) => (
          <div key={doctor.name} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-white shadow-glow">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold">{doctor.name}</h2>
                <p className="text-slate-300">{doctor.specialty}</p>
              </div>
              <span className={`rounded-full px-4 py-2 text-sm font-semibold ${doctor.status === 'متاح' ? 'bg-emerald-500/20 text-emerald-200' : 'bg-amber-500/20 text-amber-200'}`}>
                {doctor.status}
              </span>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
