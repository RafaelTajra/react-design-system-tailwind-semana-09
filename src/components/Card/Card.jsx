const variants = {
  default: 'border-slate-200 bg-white',
  featured: 'border-indigo-200 bg-brand-50',
};

export default function Card({ titulo, descricao, variant = 'default', children }) {
  return (
    <article className={`rounded-xl border p-5 shadow-sm sm:p-6 ${variants[variant] ?? variants.default}`}>
      <h2 className="text-lg font-semibold text-slate-900">{titulo}</h2>
      {descricao && <p className="mt-1 text-sm leading-relaxed text-slate-600">{descricao}</p>}
      {children && <div className="mt-5">{children}</div>}
    </article>
  );
}
