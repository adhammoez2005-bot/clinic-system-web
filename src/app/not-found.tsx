export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#020617] text-white">
      <div className="container flex min-h-screen items-center justify-center px-4 py-16">
        <div className="max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center shadow-glow">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">404</p>
          <h1 className="mt-4 text-5xl font-semibold text-white">الصفحة غير موجودة</h1>
          <p className="mt-4 text-slate-300">عذراً، لا يمكن العثور على هذه الصفحة. تأكد من الرابط أو عد إلى الصفحة الرئيسية.</p>
        </div>
      </div>
    </main>
  );
}
