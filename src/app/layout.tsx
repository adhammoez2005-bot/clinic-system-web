import "@/styles/globals.css";
import { Navbar } from '@/components/common/Navbar';
import { LanguageProvider } from '@/components/common/LanguageProvider';

export const metadata = {
  title: 'FF Clinic',
  description: 'نظام إدارة العيادات والمرضى',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <LanguageProvider>
          <Navbar />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
