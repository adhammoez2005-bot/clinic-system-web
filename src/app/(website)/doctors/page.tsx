import { doctors } from '@/data/websiteData';
import { DoctorCard } from '@/components/website/DoctorCard';

export default function DoctorsPage() {
  return (
    <main className="container py-16">
      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-glow backdrop-blur-xl text-white">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">الأطباء</p>
            <h1 className="mt-3 text-4xl font-bold text-white">فريق الأطباء المتخصص</h1>
          </div>
          <p className="max-w-xl text-slate-300">
            اختر الطبيب المناسب لك من بين أفضل المتخصصين في مختلف المجالات الطبية داخل العيادة.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} {...doctor} />
          ))}
        </div>
      </section>
    </main>
  );
}
