import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
}

const variants = {
  primary: 'bg-primary text-white hover:bg-indigo-600',
  secondary: 'bg-secondary text-white hover:bg-teal-700',
  ghost: 'bg-transparent text-white hover:bg-white/10',
  danger: 'bg-rose-500 text-white hover:bg-rose-600',
};

export function Button({ className, variant = 'primary', ...props }: ButtonProps) {
  return (
    <button className={cn('inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition', variants[variant], className)} {...props} />
  );
}
