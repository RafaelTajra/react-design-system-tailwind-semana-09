const variants = {
  neutral: 'bg-slate-100 text-slate-700',
  success: 'bg-emerald-100 text-emerald-800',
  warning: 'bg-amber-100 text-amber-900',
  error: 'bg-red-100 text-red-800',
};

export default function Badge({ variant = 'neutral', children }) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${variants[variant] ?? variants.neutral}`}>{children}</span>;
}
