import { SectionHeading } from '@/components/ui/SectionHeading';

const principles = [
  {
    title: 'Clean Architecture',
    description:
      'Modular, maintainable code with clear separation of concerns and comprehensive documentation.',
  },
  {
    title: 'Secure by Default',
    description:
      'JWT auth, RBAC, Okta SSO, encrypted data handling, and security-first API design.',
  },
  {
    title: 'Production Delivery',
    description:
      'AWS, Docker, GitHub Actions, Linux, and Nginx across live application environments.',
  },
  {
    title: 'Performance-Driven',
    description:
      'Optimized queries, pagination, caching, indexing, lazy loading, and efficient data flows.',
  },
];

export function About() {
  return (
    <section id="about" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="About"
          title="Building systems, not just features."
        />

        <div className="grid gap-16 lg:grid-cols-2">
          <div className="space-y-5 text-base leading-relaxed text-slate-600">
            <p>
              I'm Huzaifa Afraz, a full-stack engineer in Islamabad with 3+
              years of professional experience building and maintaining
              production web applications. I work across responsive frontends,
              backend services, databases, cloud infrastructure, testing, and
              deployment.
            </p>
            <p>
              At Xphyre, I build multi-tenant insurance software. At Cademys, I
              own the technical evolution of a learning platform serving more
              than 6,200 registered learners.
            </p>
            <p>
              My work includes Okta SSO and granular RBAC, insurance APIs,
              background jobs, payment systems, protected video, and legacy
              modernization. I earned my BS in Computer Science from Abasyn
              University in January 2026.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {principles.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-6 transition-shadow duration-150 hover:shadow-md"
              >
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
