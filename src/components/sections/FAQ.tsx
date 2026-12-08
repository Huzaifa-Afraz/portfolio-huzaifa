import { useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { faqs } from '@/data';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading title="Frequently Asked Questions" />

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span className="pr-4 text-sm font-medium text-slate-900">
                  {faq.question}
                </span>
                <span className="shrink-0 text-slate-400">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className={`transition-transform duration-200 ${
                      openIndex === i ? 'rotate-45' : ''
                    }`}
                  >
                    <path d="M8 3v10M3 8h10" />
                  </svg>
                </span>
              </button>
              {openIndex === i && (
                <p className="pb-5 text-sm leading-relaxed text-slate-500">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
