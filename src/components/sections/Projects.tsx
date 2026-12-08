import { useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tag } from '@/components/ui/Tag';
import { projects } from '@/data';

const INITIAL_COUNT = 3;

export function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, INITIAL_COUNT);
  const hasMore = projects.length > INITIAL_COUNT;

  return (
    <section id="projects" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Projects"
          title="Featured case studies."
          description="Real-world systems I've built end-to-end."
        />

        <div className="space-y-20">
          {visible.map((project) => (
            <article
              key={project.title}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-150 hover:shadow-md"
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
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-sky-600 transition-colors hover:text-sky-700"
                  >
                    Visit live site ↗
                  </a>
                )}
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
                      className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700"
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

        {hasMore && (
          <div className="mt-16 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-8 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-sky-400 hover:text-sky-600"
            >
              {showAll ? (
                <>
                  Show Less
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  >
                    <polyline points="18 15 12 9 6 15" />
                  </svg>
                </>
              ) : (
                <>
                  View All {projects.length} Projects
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
