import { adminPatients } from '@/data/adminData';

export default function AdminPatientsPage() {
  return (
    <main className="space-y-8">
      <section>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">قسم المرضى</p>
            <h1 className="mt-3 text-4xl font-bold text-white">إدارة الملفات الطبية</h1>
          </div>
          <button className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500">
            إضافة مريض جديد
          </button>
        </div>
      </section>
      <section className="grid gap-4">
        {adminPatients.map((patient) => (
          <div key={patient.name} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-white shadow-glow">
            <h2 className="text-2xl font-semibold">{patient.name}</h2>
            <p className="mt-2 text-slate-300">العمر: {patient.age}</p>
            <p className="mt-1 text-slate-300">آخر زيارة: {patient.lastVisit}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
