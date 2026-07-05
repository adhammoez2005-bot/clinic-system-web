'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Drawer } from '@/components/ui/drawer';
import { LanguageToggle } from '@/components/common/LanguageToggle';
import { useLanguage } from '@/components/common/LanguageProvider';

const navItems = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'doctors', href: '/doctors' },
  { key: 'services', href: '/services' },
  { key: 'contact', href: '/contact' },
];

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { t, language } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-surface/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 text-white sm:px-6">
        <Link href="/" className="text-lg font-bold tracking-tight">
          ClinicFF
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-white/80 transition hover:text-white">
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageToggle />
          <Link href="/login">
            <Button variant="ghost">{t('nav.login')}</Button>
          </Link>
          <Link href="/register">
            <Button>{t('nav.register')}</Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10 md:hidden"
          aria-label="فتح القائمة"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="القائمة">
        <nav className="flex flex-col gap-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setDrawerOpen(false)}
              className="block rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>
        <div className="mt-8 flex flex-col gap-3">
          <LanguageToggle />
          <Link href="/login" onClick={() => setDrawerOpen(false)}>
            <Button variant="ghost" className="w-full">
              {t('nav.login')}
            </Button>
          </Link>
          <Link href="/register" onClick={() => setDrawerOpen(false)}>
            <Button className="w-full">{t('nav.register')}</Button>
          </Link>
        </div>
      </Drawer>
    </header>
  );
}
