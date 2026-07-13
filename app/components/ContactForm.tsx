'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';

type SubmissionState = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionState('submitting');
    setErrorMessage('');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your message.');
      }

      form.reset();
      setSubmissionState('success');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Unable to send your message.');
      setSubmissionState('error');
    }
  }

  const fieldClasses =
    'mt-2 min-h-12 w-full rounded-lg border border-white/15 bg-[#020611] px-4 py-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-slate-500 focus:border-sky-300/70 focus:ring-2 focus:ring-sky-300/20 focus:bg-[#03081a]';

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2" noValidate>
      {/* Honeypot field — hidden from real users, catches basic bots */}
      <label className="hidden" aria-hidden="true">
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="text-sm font-medium text-slate-200">
        Name
        <input className={fieldClasses} type="text" name="name" autoComplete="name" maxLength={120} required />
      </label>
      <label className="text-sm font-medium text-slate-200">
        Email
        <input className={fieldClasses} type="email" name="email" autoComplete="email" maxLength={254} required />
      </label>
      <label className="text-sm font-medium text-slate-200">
        Company <span className="text-slate-500">(optional)</span>
        <input className={fieldClasses} type="text" name="company" autoComplete="organization" maxLength={160} />
      </label>
      <label className="text-sm font-medium text-slate-200">
        Subject
        <input className={fieldClasses} type="text" name="subject" maxLength={200} required />
      </label>
      <label className="text-sm font-medium text-slate-200 sm:col-span-2">
        Message
        <textarea className={`${fieldClasses} min-h-36 resize-y`} name="message" maxLength={5000} required />
      </label>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <motion.button
          type="submit"
          disabled={submissionState === 'submitting'}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-lg bg-sky-300 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="relative z-10">
            {submissionState === 'submitting' ? 'Sending…' : 'Send message'}
          </span>
        </motion.button>
        <div aria-live="polite" className="text-sm">
          {submissionState === 'success' && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-emerald-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Thanks—your message has been sent.
            </motion.p>
          )}
          {submissionState === 'error' && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-red-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-red-300" />
              {errorMessage}
            </motion.p>
          )}
        </div>
      </div>
    </form>
  );
}
