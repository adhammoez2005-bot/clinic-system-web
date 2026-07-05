import { Sidebar } from '@/components/common/Sidebar';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface text-white">
      <div className="container grid gap-6 lg:grid-cols-[300px_1fr] lg:items-start">
        <Sidebar />
        <main className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur-xl">
          {children}
        </main>
      </div>
    </div>
  );
}
