import { services } from '@/data/websiteData';
import { ServiceCard } from '@/components/website/ServiceCard';

export default function ServicesPage() {
  return (
    <main className="container py-16">
      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-glow backdrop-blur-xl text-white">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">الخدمات</p>
          <h1 className="mt-3 text-4xl font-bold text-white">خدمات طبية متكاملة</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            نقدم مجموعة متنوعة من الخدمات الطبية لتلبية كافة احتياجاتك الصحية في مكان واحد.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.id} title={service.title} description={service.description} />
          ))}
        </div>
      </section>
    </main>
  );
}
