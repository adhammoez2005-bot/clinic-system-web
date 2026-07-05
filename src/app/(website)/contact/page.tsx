import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  return (
    <main className="container py-16">
      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-glow backdrop-blur-xl text-white">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-400">تواصل معنا</p>
          <h1 className="mt-3 text-4xl font-bold text-white">هل لديك سؤال؟ نحن هنا لمساعدتك</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            تواصل معنا لحجز موعد أو الاستعلام عن الخدمات الطبية المتوفرة.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[1.75rem] bg-surface/80 p-8 text-slate-300">
            <h2 className="text-2xl font-semibold text-white">معلومات الاتصال</h2>
            <p className="mt-6">الهاتف: 010-1234-5678</p>
            <p className="mt-3">البريد الإلكتروني: info@ffclinic.com</p>
            <p className="mt-3">العنوان: شارع الصحة، القاهرة</p>
          </div>
          <form className="space-y-5 rounded-[1.75rem] bg-surface/80 p-8 text-slate-300">
            <Input label="الاسم" placeholder="اسمك" />
            <Input label="البريد الإلكتروني" type="email" placeholder="example@mail.com" />
            <Textarea label="رسالتي" placeholder="اكتب سؤالك هنا" />
            <Button type="submit" className="rounded-full px-6 py-3 text-sm font-semibold">
              إرسال الرسالة
            </Button>
          </form>
        </div>
      </section>
    </main>
  );
}
