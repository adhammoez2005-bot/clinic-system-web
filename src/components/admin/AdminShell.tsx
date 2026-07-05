import { Sidebar } from '@/components/common/Sidebar';
import { Avatar } from '@/components/ui/avatar';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { NotificationsDropdown } from '@/components/common/NotificationsDropdown';
import { LanguageToggle } from '@/components/common/LanguageToggle';

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#071020] text-white">
      <div className="container grid gap-6 lg:grid-cols-[280px_1fr] lg:items-start py-8">
        <Sidebar />
        <main className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div />
            <div className="flex items-center gap-3">
              <NotificationsDropdown />
              <LanguageToggle />
              <ThemeToggle />
              <div className="hidden items-center gap-3 md:flex">
                <Avatar name="Admin" size="sm" />
              </div>
            </div>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
