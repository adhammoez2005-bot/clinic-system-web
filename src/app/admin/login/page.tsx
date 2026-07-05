'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email === 'admin@clinic.com' && password === 'admin123') {
      localStorage.setItem('admin-token', 'admin-token');
      router.push('/admin/dashboard');
      return;
    }
    setError('البريد الإلكتروني أو كلمة المرور غير صحيحة.');
  };

  return (
    <main className="container py-16">
      <section className="mx-auto max-w-xl rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-glow backdrop-blur-xl text-white">
        <p className="text-sm uppercase tracking-[0.28em] text-slate-400">دخول الإدارة</p>
        <h1 className="mt-4 text-4xl font-bold">مرحبا بك مجدداً</h1>
        <p className="mt-3 text-slate-300">أدخل بيانات الدخول للوصول إلى لوحة التحكم الخاصة بك.</p>
        <form onSubmit={handleLogin} className="mt-8 space-y-6">
          <Input
            label="البريد الإلكتروني"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@clinic.com"
            required
          />
          <Input
            label="كلمة المرور"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            required
          />
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <Button type="submit" className="w-full rounded-full px-4 py-3 text-sm font-semibold">
            تسجيل دخول
          </Button>
        </form>
      </section>
    </main>
  );
}
