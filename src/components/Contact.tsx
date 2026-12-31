import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';

const contactSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).'),
  email: z.string().trim().email('Please enter a valid email address.'),
  company: z.string().trim().min(2, 'Please enter your company or organization name.'),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^[+\d\s\-()]{7,20}$/.test(val),
      'Please enter a valid phone number.'
    ),
  subject: z.string().trim().min(4, 'Please enter a brief subject.'),
  message: z.string().trim().min(15, 'Please write a message of at least 15 characters.'),
  website: z.string().optional(), // honeypot
});

type ContactFormData = z.infer<typeof contactSchema>;

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

export function Contact() {
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'sent' | 'error' | 'mailto'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [mailtoHref, setMailtoHref] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const buildMailto = (data: ContactFormData) => {
    const body = [
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Company: ${data.company}`,
      data.phone ? `Phone: ${data.phone}` : null,
      '',
      data.message,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    return `mailto:${profile.email}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${data.subject}`
    )}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (data: ContactFormData) => {
    // Honeypot check against automated spam bots
    if (data.website) {
      return;
    }

    const endpoint = CONTACT_ENDPOINT?.trim();
    if (!endpoint) {
      setMailtoHref(buildMailto(data));
      setSubmitState('mailto');
      return;
    }

    setSubmitState('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: data.fullName,
          email: data.email,
          company: data.company,
          phone: data.phone || '',
          subject: data.subject,
          message: data.message,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed (${response.status}).`);
      }

      setSubmitState('sent');
      reset();
    } catch (err) {
      setMailtoHref(buildMailto(data));
      setErrorMessage(
        err instanceof Error
          ? `${err.message} You can send your message directly via email below.`
          : 'Unable to send your message right now. Please use the email client option below.'
      );
      setSubmitState('error');
    }
  };

  return (
    <section
      id="contact"
      className="section-band-glow relative bg-transparent py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Executive Contact Details */}
          <div className="lg:col-span-5">
            <span className="section-label">Executive Connect</span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white sm:text-4xl">
              Let&apos;s Connect &amp; Build the Future of Manufacturing
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              Open to professional conversations, manufacturing leadership opportunities, production planning initiatives, operational excellence projects and digital transformation collaborations.
            </p>

            <div className="mt-8 space-y-4">
              <div className="executive-card flex items-center gap-4 rounded-2xl p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-corporate/10 text-corporate dark:bg-gold/15 dark:text-gold">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slatecorp dark:text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="truncate block text-sm font-semibold text-navy-900 hover:text-corporate dark:text-white dark:hover:text-gold"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="executive-card flex items-center gap-4 rounded-2xl p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slatecorp dark:text-slate-400">
                    Phone
                  </p>
                  <a
                    href={profile.phoneHref}
                    className="font-stats text-sm font-bold text-navy-900 hover:text-success dark:text-white dark:hover:text-success"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="executive-card flex items-center gap-4 rounded-2xl p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold-dark dark:text-gold">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slatecorp dark:text-slate-400">
                    Base Location
                  </p>
                  <p className="text-sm font-semibold text-navy-900 dark:text-white">
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={profile.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-success dark:bg-white/10 dark:hover:bg-success"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Directly
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 transition hover:border-corporate hover:text-corporate dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-gold dark:hover:text-gold"
              >
                <Mail className="h-3.5 w-3.5" />
                Send Email
              </a>
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-corporate/30 bg-corporate/10 px-4 py-2.5 text-xs font-semibold text-corporate transition hover:bg-corporate hover:text-white dark:border-corporate-light/30 dark:text-corporate-light dark:hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              )}
              {profile.githubUrl ? (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 transition hover:border-corporate dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              ) : (
                <span
                  title="GitHub profile URL not provided in resume"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-medium text-slate-400 dark:border-white/10 dark:text-slate-500"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub (Pending URL)
                </span>
              )}
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="executive-card rounded-3xl p-6 shadow-card sm:p-8 lg:p-10"
            >
              <h3 className="font-heading text-xl font-bold text-navy-900 dark:text-white">
                Send a Professional Message
              </h3>
              <p className="mt-1 text-xs text-slatecorp dark:text-slate-400">
                {CONTACT_ENDPOINT?.trim()
                  ? 'Messages are delivered securely via the configured endpoint.'
                  : 'Form endpoint is not configured yet — submitting prepares a pre-filled email draft to send directly to N. Lokesh.'}
              </p>

              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-xs font-semibold text-navy-900 dark:text-slate-200"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Your full name"
                    {...register('fullName')}
                    className="w-full rounded-xl border border-slate-300 bg-offwhite px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-corporate focus:outline-none focus:ring-2 focus:ring-corporate/25 dark:border-white/15 dark:bg-navy-900 dark:text-white"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-500">{errors.fullName.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-semibold text-navy-900 dark:text-slate-200"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    {...register('email')}
                    className="w-full rounded-xl border border-slate-300 bg-offwhite px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-corporate focus:outline-none focus:ring-2 focus:ring-corporate/25 dark:border-white/15 dark:bg-navy-900 dark:text-white"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="company"
                    className="mb-1.5 block text-xs font-semibold text-navy-900 dark:text-slate-200"
                  >
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="company"
                    type="text"
                    placeholder="Organization"
                    {...register('company')}
                    className="w-full rounded-xl border border-slate-300 bg-offwhite px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-corporate focus:outline-none focus:ring-2 focus:ring-corporate/25 dark:border-white/15 dark:bg-navy-900 dark:text-white"
                  />
                  {errors.company && (
                    <p className="mt-1 text-xs text-red-500">{errors.company.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-xs font-semibold text-navy-900 dark:text-slate-200"
                  >
                    Phone Number <span className="font-normal text-slate-400">(Optional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 ..."
                    {...register('phone')}
                    className="w-full rounded-xl border border-slate-300 bg-offwhite px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-corporate focus:outline-none focus:ring-2 focus:ring-corporate/25 dark:border-white/15 dark:bg-navy-900 dark:text-white"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="mb-1.5 block text-xs font-semibold text-navy-900 dark:text-slate-200"
                >
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Leadership opportunity, operational excellence inquiry, etc."
                  {...register('subject')}
                  className="w-full rounded-xl border border-slate-300 bg-offwhite px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-corporate focus:outline-none focus:ring-2 focus:ring-corporate/25 dark:border-white/15 dark:bg-navy-900 dark:text-white"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-xs font-semibold text-navy-900 dark:text-slate-200"
                >
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Share details regarding your opportunity, initiative, or collaboration..."
                  {...register('message')}
                  className="w-full resize-none rounded-xl border border-slate-300 bg-offwhite px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-corporate focus:outline-none focus:ring-2 focus:ring-corporate/25 dark:border-white/15 dark:bg-navy-900 dark:text-white"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
                )}
              </div>

              {/* Honest Feedback States */}
              {submitState === 'sent' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-success/40 bg-success/10 p-4 text-xs text-success"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Thank you! Your message has been successfully delivered to the configured email endpoint.
                  </span>
                </div>
              )}

              {submitState === 'mailto' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-gold/45 bg-gold/10 p-4 text-xs text-navy-900 dark:text-slate-100"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark dark:text-gold" />
                    <div>
                      <p className="font-semibold">
                        Message was not automatically sent (no email API endpoint configured).
                      </p>
                      <p className="mt-1 text-slate-600 dark:text-slate-300">
                        To enable direct submission, set{' '}
                        <code className="rounded bg-slate-200/80 px-1 py-0.5 dark:bg-white/10">
                          VITE_CONTACT_ENDPOINT
                        </code>{' '}
                        in your environment (see README). Meanwhile, click below to open your pre-filled email draft:
                      </p>
                      <a
                        href={mailtoHref}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-corporate px-3.5 py-2 text-xs font-semibold text-white hover:bg-corporate-hover"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open Pre-Filled Email Draft
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-xs text-red-600 dark:text-red-300"
                >
                  <p className="font-semibold">{errorMessage}</p>
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="mt-2.5 inline-flex items-center gap-1.5 font-semibold underline"
                    >
                      Send via Email Client instead
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-corporate px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-corporate/25 transition hover:bg-corporate-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitState === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    {CONTACT_ENDPOINT?.trim() ? 'Send Message' : 'Prepare Email Message'}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
