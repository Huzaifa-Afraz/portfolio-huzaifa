import { SectionHeading } from '@/components/ui/SectionHeading';
import { skills, strengths } from '@/data';

export function Skills() {
  return (
    <section id="skills" className="border-t border-slate-200 bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Skills"
          title="Technical expertise."
          description="The technologies and tools I use to build production systems."
        />

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-sky-50 px-3 py-1.5 text-sm font-medium text-sky-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-slate-200 pt-12">
          <h3 className="text-sm font-semibold text-slate-900">
            What I'm Best At
          </h3>
          <ul className="mt-4 space-y-3">
            {strengths.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-slate-600"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-sky-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
