import { useState, useRef } from 'react';
import type { FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus('sending');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      );
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="border-t border-slate-200 bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Contact"
          title="Let's build something great."
          description="Have a project in mind? Let's discuss how I can help."
        />

        <div className="grid gap-16 lg:grid-cols-2">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700"
              >
                Name
              </label>
              <input
                id="name"
                name="from_name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 block w-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-sky-500 focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700"
              >
                Email
              </label>
              <input
                id="email"
                name="reply_to"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 block w-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-sky-500 focus:outline-none"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-slate-700"
              >
                Project Details
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-1 block w-full resize-none border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-sky-500 focus:outline-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              disabled={status === 'sending'}
            >
              {status === 'sending'
                ? 'Sending...'
                : status === 'sent'
                  ? 'Message Sent!'
                  : status === 'error'
                    ? 'Failed — Try Again'
                    : 'Send Message'}
            </Button>

            {status === 'sent' && (
              <p className="text-sm text-green-600">
                Thanks! I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-600">
                Something went wrong. Please try again or email me directly.
              </p>
            )}
          </form>

          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Email</h3>
              <a
                href="mailto:huzaifaafraz90@gmail.com"
                className="mt-1 block text-sm text-sky-600 hover:text-sky-700"
              >
                huzaifaafraz90@gmail.com
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Phone</h3>
              <a
                href="tel:+923111553572"
                className="mt-1 block text-sm text-sky-600 hover:text-sky-700"
              >
                +92 311 1553572
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">LinkedIn</h3>
              <a
                href="https://linkedin.com/in/huzaifa-afraz"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm text-sky-600 hover:text-sky-700"
              >
                linkedin.com/in/huzaifa-afraz
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">GitHub</h3>
              <a
                href="https://github.com/huzaifa-afraz"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm text-sky-600 hover:text-sky-700"
              >
                github.com/huzaifa-afraz
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Location</h3>
              <p className="mt-1 text-sm text-slate-500">
                Islamabad, Pakistan &middot; UTC+5
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
