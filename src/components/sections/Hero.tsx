import { LinkButton } from '@/components/ui/Button';

const stack = ['React & Next.js', 'Node & NestJS', 'TypeScript', 'AWS', 'PostgreSQL', 'Auth & SSO'];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl">
          <div className="flex flex-wrap gap-2">
            {stack.map((item) => (
              <span
                key={item}
                className="rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700"
              >
                {item}
              </span>
            ))}
          </div>

          <h1 className="mt-8 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Huzaifa Afraz
          </h1>
          <p className="mt-2 text-2xl font-semibold text-sky-600 sm:text-3xl">
            Full-Stack Engineer.
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-500">
            I build and scale production SaaS platforms with React, Next.js,
            Node.js, NestJS, PostgreSQL, and AWS — from responsive interfaces to
            secure APIs, cloud infrastructure, and reliable deployments.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <LinkButton href="#contact" variant="primary">
              Hire Me
            </LinkButton>
            <LinkButton href="#projects" variant="outline">
              View Projects
            </LinkButton>
            <LinkButton
              href="/Huzaifa_Afraz_Full_Stack_Developer_CV.pdf"
              download
              variant="outline"
            >
              Download CV
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
