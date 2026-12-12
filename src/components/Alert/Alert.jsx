const variants = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  error: 'border-red-200 bg-red-50 text-red-900',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
};

export default function Alert({ variant = 'success', titulo, children }) {
  return (
    <div role={variant === 'error' ? 'alert' : 'status'} className={`rounded-lg border px-4 py-3 text-sm ${variants[variant] ?? variants.success}`}>
      <p className="font-semibold">{titulo}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}
