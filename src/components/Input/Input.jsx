import { useId } from 'react';

const variants = {
  default: 'border-slate-300 focus:border-brand-600 focus:ring-indigo-100',
  error: 'border-red-500 focus:border-red-600 focus:ring-red-100',
  success: 'border-emerald-500 focus:border-emerald-600 focus:ring-emerald-100',
};

export default function Input({ label, variant = 'default', message, id, ...props }) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-slate-800">{label}</label>
      <input {...props} id={inputId} aria-invalid={variant === 'error'}
        aria-describedby={message ? `${inputId}-message` : undefined}
        className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 disabled:bg-slate-100 ${variants[variant] ?? variants.default}`} />
      {message && <p id={`${inputId}-message`} className={`text-xs ${variant === 'error' ? 'text-red-700' : 'text-slate-600'}`}>{message}</p>}
    </div>
  );
}
