import { Star } from 'lucide-react';

interface ReviewCardProps {
  name: string;
  message: string;
  rating: number;
}

export function ReviewCard({ name, message, rating }: ReviewCardProps) {
  return (
    <article className="rounded-[2rem] border border-white/10 bg-white/5 p-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-semibold text-white">{name}</h3>
        <span className="inline-flex items-center gap-1 text-sm text-amber-300">
          <Star className="h-4 w-4" /> {rating}
        </span>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-300">{message}</p>
    </article>
  );
}
