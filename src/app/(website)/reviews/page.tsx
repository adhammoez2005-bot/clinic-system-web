import { reviews } from '@/data/websiteData';
import { ReviewCard } from '@/components/website/ReviewCard';

export default function ReviewsPage() {
  return (
    <main className="container py-16">
      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-glow backdrop-blur-xl text-white">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">التقييمات</p>
          <h1 className="mt-3 text-4xl font-bold text-white">آراء مرضانا</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            استعرض ردود فعل العملاء حول تجربتهم الطبية وخدمتنا داخل العيادة.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} {...review} />
          ))}
        </div>
      </section>
    </main>
  );
}
