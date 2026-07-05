import Link from 'next/link';
import { Star } from 'lucide-react';

interface DoctorCardProps {
  id: string;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  experience: string;
  bio: string;
}

export function DoctorCard({ id, name, specialty, location, rating, experience, bio }: DoctorCardProps) {
  return (
    <article className="group rounded-[2rem] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-white">{name}</h3>
          <p className="mt-1 text-sm text-slate-300">{specialty}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-sm text-emerald-300">
          <Star className="h-4 w-4" /> {rating}
        </span>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-300">{bio}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-400">
        <span>{location}</span>
        <span>•</span>
        <span>{experience}</span>
      </div>
      <Link
        href={`/doctors/${id}`}
        className="mt-6 inline-flex items-center rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
      >
        تفاصيل الطبيب
      </Link>
    </article>
  );
}
