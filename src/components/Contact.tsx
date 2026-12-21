'use client';

import { useState, type FormEvent } from 'react';
import Card from './Card';
import { Send, Sparkles, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const Contact = () => {
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const isSubmitting = status === 'submitting';

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/7e599eb4bb383b589a5447a228734b20', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.success === 'false')) {
        throw new Error(data?.message || 'Something went wrong. Please try again.');
      }

      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Failed to send message. Please try again.'
      );
    }
  };

  return (
    <Card className="w-full max-w-lg mx-auto !p-6 sm:!p-8">
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-xs font-semibold text-brand mb-2">
          <Sparkles size={13} />
          <span>Send a Message</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          Let&#39;s build something together
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Fill out the details below and I&#39;ll get back to you promptly.
        </p>
      </div>

      <form
        // action="https://formsubmit.co/fe9ae58f3b329ce19129468760d89919"
        // action="https://formsubmit.co/samuelshonde07@gmail.com"
        // method="POST"
        onSubmit={handleSubmit}
        className="space-y-4 text-xs sm:text-sm"
      >
        <input type="hidden" name="_template" value="table" />

        <div>
          <label htmlFor="contact-name" className="block font-medium text-foreground mb-1.5">
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="John Doe"
            required
            disabled={isSubmitting}
            className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block font-medium text-foreground mb-1.5">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="john@example.com"
            required
            disabled={isSubmitting}
            className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block font-medium text-foreground mb-1.5">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Tell me about your project, timeline, or idea..."
            required
            disabled={isSubmitting}
            className="w-full px-3.5 py-2.5 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand/40 focus:border-brand transition-all resize-none disabled:opacity-60 disabled:cursor-not-allowed"
          />
        </div>

        {status === 'success' && (
          <div
            role="status"
            className="flex items-start gap-2.5 px-3.5 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm"
          >
            <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
            <span>Message sent! Thanks for reaching out — I&#39;ll get back to you soon.</span>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="flex items-start gap-2.5 px-3.5 py-3 rounded-xl bg-destructive/10 border border-destructive/25 text-destructive text-xs sm:text-sm"
          >
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="w-full py-3 px-4 rounded-xl bg-foreground text-background font-semibold text-sm hover:opacity-90 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 shadow-xs group disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </>
          )}
        </button>
      </form>
    </Card>
  );
};

export default Contact;
