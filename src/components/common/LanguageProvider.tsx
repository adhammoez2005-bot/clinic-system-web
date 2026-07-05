'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Language = 'ar' | 'en';

const STORAGE_KEY = 'app-language';

const dictionaries = {
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'عنّا',
      doctors: 'الأطباء',
      services: 'الخدمات',
      contact: 'التواصل',
      login: 'دخول',
      register: 'تسجيل',
      menu: 'القائمة',
    },
    admin: {
      title: 'لوحة التحكم',
      welcome: 'مرحباً بك في إدارة العيادة',
      description: 'راقب أحوال المواعيد والمرضى والخدمات من مكان واحد بسرعة وسهولة.',
      appointments: 'إدارة المواعيد',
      patients: 'عرض المرضى',
      upcoming: 'المواعيد القادمة',
      viewAll: 'عرض الكل',
      queue: 'الصف القادم',
      messages: 'الرسائل الأخيرة',
      allMessages: 'كل الرسائل',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      doctors: 'Doctors',
      services: 'Services',
      contact: 'Contact',
      login: 'Login',
      register: 'Register',
      menu: 'Menu',
    },
    admin: {
      title: 'Dashboard',
      welcome: 'Welcome to clinic management',
      description: 'Monitor appointments, patients, and services from one place quickly and easily.',
      appointments: 'Manage appointments',
      patients: 'View patients',
      upcoming: 'Upcoming appointments',
      viewAll: 'View all',
      queue: 'Next in line',
      messages: 'Recent messages',
      allMessages: 'All messages',
    },
  },
} as const;

type LanguageContextValue = {
  language: Language;
  setLanguage: (value: Language) => void;
  t: (path: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ar');

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') {
      setLanguageState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.style.direction = language === 'ar' ? 'rtl' : 'ltr';
    window.localStorage.setItem(STORAGE_KEY, language);
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage: setLanguageState,
    t: (path: string) => {
      const keys = path.split('.');
      let current: unknown = dictionaries[language];

      for (const key of keys) {
        if (typeof current === 'object' && current !== null && key in current) {
          current = (current as Record<string, unknown>)[key];
        } else {
          return path;
        }
      }

      return typeof current === 'string' ? current : path;
    },
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useLanguage must be used inside a LanguageProvider');
  }

  return context;
}
