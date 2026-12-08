import { SectionHeading } from '@/components/ui/SectionHeading';
import { services } from '@/data';

export function Services() {
  return (
    <section id="services" className="border-t border-slate-200 bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Services"
          title="What I can build for you."
          description="End-to-end development services for businesses that need reliable, scalable web solutions."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-8 transition-shadow duration-150 hover:shadow-md"
            >
              <h3 className="text-base font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {service.description}
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                  Includes
                </p>
                <ul className="mt-3 space-y-2">
                  {service.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-sky-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-auto pt-6 text-xs font-medium text-sky-600">
                {service.deliverable}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
