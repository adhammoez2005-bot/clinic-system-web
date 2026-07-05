export default function AboutPage() {
  return (
    <main className="container py-16">
      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-glow backdrop-blur-xl text-white">
        <p className="text-sm uppercase tracking-[0.28em] text-slate-400">من نحن</p>
        <h1 className="mt-4 text-4xl font-bold text-white">رعاية صحية آمنة ومريحة</h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">
          في عيادة FF نقدم تجربة طبية متكاملة من أول تواصل وحتى المتابعة مع فريق طبي محترف وتقنيات حديثة.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-[1.75rem] bg-surface/80 p-6">
            <h2 className="text-xl font-semibold text-white">رؤيتنا</h2>
            <p className="mt-4 text-slate-300">نهدف لتقديم رعاية طبية موثوقة وسريعة لكل أفراد المجتمع.</p>
          </div>
          <div className="rounded-[1.75rem] bg-surface/80 p-6">
            <h2 className="text-xl font-semibold text-white">قيمنا</h2>
            <ul className="mt-4 space-y-3 text-slate-300">
              <li>● الاحترافية والموثوقية</li>
              <li>● راحة المريض أولاً</li>
              <li>● الاعتمادية والرعاية الشخصية</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
