import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tag } from '@/components/ui/Tag';
import { projects } from '@/data';

export function Projects() {
  return (
    <section id="projects" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Projects"
          title="Featured case studies."
          description="Real-world systems I've built end-to-end."
        />

        <div className="space-y-20">
          {projects.map((project) => (
            <article
              key={project.title}
              className="border border-slate-200 bg-white"
            >
              <div className="border-b border-slate-200 px-8 py-6">
                <h3 className="text-xl font-bold text-slate-900">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {project.subtitle}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>

              <div className="grid gap-px bg-slate-200 md:grid-cols-3">
                <div className="bg-white p-8">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                    Problem
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.problem}
                  </p>
                </div>
                <div className="bg-white p-8">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                    Solution
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.solution}
                  </p>
                </div>
                <div className="bg-white p-8">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                    Results
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.results}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200 px-8 py-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
                  Key Features
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.features.map((f) => (
                    <span
                      key={f}
                      className="border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700"
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm text-slate-500 italic">
                  {project.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
