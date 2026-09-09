import { stats } from '@/data';

export function Stats() {
  return (
    <section className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-slate-200 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="px-6 py-10 text-center">
            <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            <p className="mt-1 text-sm font-semibold text-indigo-600">
              {stat.label}
            </p>
            <p className="mt-2 hidden text-xs leading-relaxed text-slate-400 sm:block">
              {stat.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
