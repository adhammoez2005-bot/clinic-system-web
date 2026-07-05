import Link from 'next/link';
import { stats, doctors, services, reviews } from '@/data/websiteData';
import { DoctorCard } from '@/components/website/DoctorCard';
import { ServiceCard } from '@/components/website/ServiceCard';
import { ReviewCard } from '@/components/website/ReviewCard';

export default function HomePage() {
  return (
    <main>
      <section className="container py-16">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 px-8 py-16 shadow-glow backdrop-blur-xl text-center text-white">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">احجز موعدك الآن</p>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white md:text-6xl">أفضل رعاية صحية في خطوات بسيطة</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            فريق من الأطباء المتخصصين وخدمات طبية متكاملة لضمان تجربة مريحة وسريعة من أول تواصل وحتى المتابعة.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/booking" className="rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500">
              احجز الآن
            </Link>
            <Link href="/about" className="rounded-full border border-white/10 px-8 py-3 text-sm font-semibold text-white/90 transition hover:bg-white/10">
              اكتشف المزيد
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <article key={item.label} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 text-white shadow-glow">
              <p className="text-sm text-slate-400">{item.label}</p>
              <h2 className="mt-4 text-3xl font-semibold">{item.value}</h2>
            </article>
          ))}
        </div>
      </section>

      <section className="container py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">أفضل الأطباء</p>
            <h2 className="mt-3 text-3xl font-bold text-white">فريقنا الطبي</h2>
          </div>
          <Link href="/doctors" className="text-sm text-primary transition hover:text-indigo-300">
            عرض كل الأطباء
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} {...doctor} />
          ))}
        </div>
      </section>

      <section className="container py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">خدماتنا</p>
            <h2 className="mt-3 text-3xl font-bold text-white">اختر الخدمة المناسبة لك</h2>
          </div>
          <Link href="/services" className="text-sm text-primary transition hover:text-indigo-300">
            عرض كل الخدمات
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.id} title={service.title} description={service.description} />
          ))}
        </div>
      </section>

      <section className="container py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">آراء عملائنا</p>
            <h2 className="mt-3 text-3xl font-bold text-white">تقييمات المرضى</h2>
          </div>
          <Link href="/reviews" className="text-sm text-primary transition hover:text-indigo-300">
            قراءة المزيد
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.id} {...review} />
          ))}
        </div>
      </section>
    </main>
  );
}
