import { SectionHeading } from '@/components/ui/SectionHeading';
import { experience } from '@/data';

export function Experience() {
  return (
    <section id="experience" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label="Experience" title="Career timeline." />

        <div className="relative border-l border-slate-200 pl-8">
          {experience.map((role, i) => (
            <div
              key={`${role.company}-${i}`}
              className={`relative pb-12 ${i === experience.length - 1 ? 'pb-0' : ''}`}
            >
              {/* Timeline dot */}
              <div className="absolute -left-[calc(2rem+4px)] top-1 h-2 w-2 bg-indigo-600" />

              <span className="text-xs font-medium text-slate-400">
                {role.period}
              </span>
              <h3 className="mt-1 text-lg font-semibold text-slate-900">
                {role.title}
              </h3>
              <p className="text-sm font-medium text-indigo-600">
                {role.company}
                {role.location && (
                  <span className="text-slate-400">
                    {' '}
                    &middot; {role.location}
                  </span>
                )}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                {role.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {role.highlights.map((h) => (
                  <span
                    key={h}
                    className="border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs text-slate-600"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
