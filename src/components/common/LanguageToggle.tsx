'use client';

import { Languages } from 'lucide-react';
import { useLanguage } from '@/components/common/LanguageProvider';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
      className="inline-flex h-11 min-w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10"
      aria-label="Toggle language"
    >
      <span className="flex items-center gap-2">
        <Languages className="h-4 w-4" />
        <span>{language === 'ar' ? 'EN' : 'AR'}</span>
      </span>
    </button>
  );
}
