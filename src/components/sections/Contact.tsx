import { useState } from 'react';
import type { FormEvent } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:huzaifa.hashmi@xphyre.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="border-t border-slate-200 bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Contact"
          title="Let's build something great."
          description="Have a project in mind? Let's discuss how I can help."
        />

        <div className="grid gap-16 lg:grid-cols-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 block w-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:outline-none"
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
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 block w-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:outline-none"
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
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-1 block w-full resize-none border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:outline-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <Button type="submit" variant="primary">
              Send Message
            </Button>
          </form>

          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Email</h3>
              <a
                href="mailto:huzaifa.hashmi@xphyre.com"
                className="mt-1 block text-sm text-indigo-600 hover:text-indigo-700"
              >
                huzaifa.hashmi@xphyre.com
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">LinkedIn</h3>
              <a
                href="https://linkedin.com/in/huzaifa-afraz"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm text-indigo-600 hover:text-indigo-700"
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
                className="mt-1 block text-sm text-indigo-600 hover:text-indigo-700"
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
