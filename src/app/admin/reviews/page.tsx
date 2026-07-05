import { adminReviews } from '@/data/adminData';

export default function AdminReviewsPage() {
  return (
    <main className="space-y-8">
      <section>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">قسم التقييمات</p>
            <h1 className="mt-3 text-4xl font-bold text-white">آراء المرضى</h1>
          </div>
          <p className="text-slate-300">عرض أحدث التقييمات لضمان جودة الخدمة.</p>
        </div>
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        {adminReviews.map((review) => (
          <div key={review.name} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-white shadow-glow">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-primary/20 px-3 py-1 text-sm font-semibold text-primary">{review.rating} ★</span>
              <h2 className="text-xl font-semibold">{review.name}</h2>
            </div>
            <p className="mt-4 text-slate-300">{review.message}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
