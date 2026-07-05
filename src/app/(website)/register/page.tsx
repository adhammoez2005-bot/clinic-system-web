'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(`تم إنشاء الحساب بنجاح لـ ${name || 'المستخدم'}`);
  };

  return (
    <main className="container py-16">
      <section className="mx-auto max-w-xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow backdrop-blur-xl text-white sm:p-10">
        <p className="text-sm uppercase tracking-[0.28em] text-slate-400">إنشاء حساب جديد</p>
        <h1 className="mt-4 text-4xl font-bold">ابدأ رحلتك معنا</h1>
        <p className="mt-3 text-slate-300">أنشئ حساباً جديداً لحجز المواعيد والوصول إلى خدماتنا بسهولة.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <Input
            label="الاسم الكامل"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="أدخل اسمك"
            required
          />
          <Input
            label="البريد الإلكتروني"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
            required
          />
          <Input
            label="كلمة المرور"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="********"
            required
          />

          {message ? <p className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">{message}</p> : null}

          <Button type="submit" className="w-full rounded-full px-4 py-3 text-sm font-semibold">
            إنشاء الحساب
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-300">
          لديك حساب بالفعل؟{' '}
          <Link href="/login" className="font-semibold text-primary hover:text-indigo-300">
            تسجيل الدخول
          </Link>
        </p>
      </section>
    </main>
  );
}
