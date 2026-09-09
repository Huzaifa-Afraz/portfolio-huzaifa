interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
}

export function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-16">
      {label && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
          {label}
        </span>
      )}
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-lg text-slate-500">{description}</p>
      )}
    </div>
  );
}
