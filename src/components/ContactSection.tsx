import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, RotateCcw } from 'lucide-react';
import { BRAND, BUDGET_OPTIONS, SERVICES } from '../data/stakdContent';
import {
  buildMailtoHref,
  formatInquirySummary,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../lib/contactForm';

interface ContactSectionProps {
  selectedService?: string;
}

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; message: string }
  | { status: 'mailto'; mailtoUrl: string; summary: string; message: string }
  | { status: 'error'; mailtoUrl: string; summary: string; message: string; retryable: boolean };

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  businessName: '',
  service: SERVICES[0].title,
  budget: BUDGET_OPTIONS[2],
  description: '',
  website: '',
};

const INPUT_CLASS =
  'mt-2 h-11 w-full rounded-[2px] border border-[#8895A5]/28 bg-[#0B0D10]/90 px-3.5 text-[14px] text-[#B8C2CC] placeholder:text-[#8895A5]/65 transition-colors focus:border-[#3D5A80] focus:outline-none';

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (!selectedService) return;
    setValues((prev) => ({ ...prev, service: selectedService }));
    setSubmission((prev) => (prev.status === 'idle' ? prev : { status: 'idle' }));
  }, [selectedService]);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submission.status !== 'idle' && submission.status !== 'submitting') {
      setSubmission({ status: 'idle' });
    }
  };

  const submitInquiry = async () => {
    if (inFlightRef.current) return;

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmission({ status: 'idle' });
      return;
    }

    inFlightRef.current = true;
    setErrors({});
    setSubmission({ status: 'submitting' });

    const fallbackMailto = buildMailtoHref(values, BRAND.email);
    const summary = formatInquirySummary(values);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as {
        sent?: boolean;
        mode?: 'sent' | 'mailto' | 'error';
        retryable?: boolean;
        mailtoUrl?: string;
        message?: string;
        errors?: ContactFormErrors;
      } | null;

      if (!response.ok) {
        if (payload?.errors) {
          setErrors(payload.errors);
          setSubmission({ status: 'idle' });
          return;
        }
        setSubmission({
          status: 'error',
          mailtoUrl: payload?.mailtoUrl || fallbackMailto,
          summary,
          retryable: payload?.retryable !== false,
          message:
            payload?.message ||
            'Automated email delivery could not complete right now. Please try again or use the direct email link below.',
        });
        return;
      }

      if (payload?.sent === true) {
        setSubmission({
          status: 'sent',
          message:
            payload.message || `Your inquiry was delivered to ${BRAND.email}. We will respond directly by email.`,
        });
        setValues(INITIAL_VALUES);
      } else {
        setSubmission({
          status: 'mailto',
          mailtoUrl: payload?.mailtoUrl || fallbackMailto,
          summary,
          message:
            payload?.message ||
            `Automated email delivery is not configured yet on this server. Open the prefilled email below to send your inquiry directly to ${BRAND.email}.`,
        });
      }
    } catch {
      setSubmission({
        status: 'error',
        mailtoUrl: fallbackMailto,
        summary,
        retryable: true,
        message:
          'Unable to reach the inquiry server. Check your connection and retry, or send your inquiry directly using your email app below.',
      });
    } finally {
      inFlightRef.current = false;
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void submitInquiry();
  };

  const handleCopySummary = async (summary: string) => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#0B0D10] py-24 text-[#B8C2CC] sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-5">
          <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#8895A5]">
            Start a Project
          </p>
          <h2
            className="font-display mt-3 text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#B8C2CC]"
            style={{ textWrap: 'balance' }}
          >
            Let&apos;s build your next project.
          </h2>
          <p className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.7] text-[#8895A5]">
            Share your goals, scope, and timeline. Every inquiry is directed straight to STAKD for a thoughtful, personal reply.
          </p>

          <div className="mt-12 space-y-6 border-t border-[#8895A5]/20 pt-8">
            <div>
              <p className="text-[11.5px] font-semibold tracking-[0.1em] uppercase text-[#8895A5]">
                Direct Email
              </p>
              <a
                href={`mailto:${BRAND.email}`}
                className="mt-1.5 inline-flex items-center gap-2 text-[16px] font-medium text-[#B8C2CC] transition-colors hover:text-[#8895A5]"
              >
                <Mail className="h-4 w-4 text-[#8895A5]" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
            </div>

            <div>
              <p className="text-[11.5px] font-semibold tracking-[0.1em] uppercase text-[#8895A5]">
                Instagram
              </p>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1.5 text-[16px] font-medium text-[#B8C2CC] transition-colors hover:text-[#8895A5]"
              >
                <span>{BRAND.instagramHandle}</span>
                <ArrowUpRight className="h-4 w-4 text-[#8895A5]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="stakd-glass stakd-glass-blur rounded-[2px] p-6 sm:p-9">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Off-screen honeypot field for spam filtering */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website ?? ''}
                  onChange={(e) => handleChange('website', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[12.5px] font-medium tracking-[0.02em] text-[#B8C2CC]"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className={INPUT_CLASS}
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-[12px] text-[#B8C2CC]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[12.5px] font-medium tracking-[0.02em] text-[#B8C2CC]"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={INPUT_CLASS}
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-[12px] text-[#B8C2CC]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-business"
                    className="block text-[12.5px] font-medium tracking-[0.02em] text-[#B8C2CC]"
                  >
                    Business name
                  </label>
                  <input
                    id="contact-business"
                    name="businessName"
                    type="text"
                    autoComplete="organization"
                    value={values.businessName}
                    onChange={(e) => handleChange('businessName', e.target.value)}
                    placeholder="Company or brand (optional)"
                    aria-invalid={Boolean(errors.businessName)}
                    className={INPUT_CLASS}
                  />
                  {errors.businessName && (
                    <p role="alert" className="mt-1.5 text-[12px] text-[#B8C2CC]">
                      {errors.businessName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-[12.5px] font-medium tracking-[0.02em] text-[#B8C2CC]"
                  >
                    Estimated budget
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={values.budget}
                    onChange={(e) => handleChange('budget', e.target.value)}
                    className={INPUT_CLASS}
                  >
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#0B0D10] text-[#B8C2CC]">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-[12.5px] font-medium tracking-[0.02em] text-[#B8C2CC]"
                >
                  Service required
                </label>
                <select
                  id="contact-service"
                  name="service"
                  required
                  value={values.service}
                  onChange={(e) => handleChange('service', e.target.value)}
                  className={INPUT_CLASS}
                >
                  {SERVICES.map((service) => (
                    <option
                      key={service.id}
                      value={service.title}
                      className="bg-[#0B0D10] text-[#B8C2CC]"
                    >
                      {service.title}
                    </option>
                  ))}
                  <option value="Multiple Services" className="bg-[#0B0D10] text-[#B8C2CC]">
                    Multiple Services
                  </option>
                </select>
                {errors.service && (
                  <p role="alert" className="mt-1.5 text-[12px] text-[#B8C2CC]">
                    {errors.service}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-description"
                  className="block text-[12.5px] font-medium tracking-[0.02em] text-[#B8C2CC]"
                >
                  Project description
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={4}
                  required
                  value={values.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Outline your objectives, target launch window, and any relevant references."
                  aria-invalid={Boolean(errors.description)}
                  className="mt-2 w-full rounded-[2px] border border-[#8895A5]/28 bg-[#0B0D10]/90 px-3.5 py-3 text-[14px] leading-[1.6] text-[#B8C2CC] placeholder:text-[#8895A5]/65 transition-colors focus:border-[#3D5A80] focus:outline-none"
                />
                {errors.description && (
                  <p role="alert" className="mt-1.5 text-[12px] text-[#B8C2CC]">
                    {errors.description}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-4 border-t border-[#8895A5]/18 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] text-[#8895A5]">
                  Directed to {BRAND.email}
                </p>

                <button
                  type="submit"
                  disabled={submission.status === 'submitting'}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-[2px] border border-[#3D5A80] bg-[#3D5A80] px-7 py-2.5 text-[13.5px] font-semibold tracking-[0.015em] text-[#B8C2CC] transition-colors duration-150 hover:border-[#8895A5]/60 hover:bg-[#303740] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {submission.status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
                </button>
              </div>
            </form>

            {submission.status === 'sent' && (
              <div
                role="status"
                className="mt-6 border border-[#3D5A80] bg-[#0B0D10] p-5"
              >
                <p className="font-display text-[15px] font-semibold text-[#B8C2CC]">
                  Inquiry delivered
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#8895A5]">
                  {submission.message}
                </p>
              </div>
            )}

            {submission.status === 'mailto' && (
              <div
                role="status"
                className="mt-6 border border-[#8895A5]/35 bg-[#0B0D10] p-5"
              >
                <p className="font-display text-[15px] font-semibold text-[#B8C2CC]">
                  Direct email handoff required
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#8895A5]">
                  {submission.message}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={submission.mailtoUrl}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#3D5A80] bg-[#3D5A80] px-4 py-2 text-[13px] font-semibold text-[#B8C2CC] transition-colors hover:border-[#8895A5]/60 hover:bg-[#303740] whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email {BRAND.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopySummary(submission.summary)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#8895A5]/30 bg-transparent px-4 py-2 text-[13px] font-medium text-[#B8C2CC] transition-colors hover:border-[#3D5A80] hover:bg-[#303740] cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Copied Details</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Inquiry Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {submission.status === 'error' && (
              <div
                role="alert"
                className="mt-6 border border-[#8895A5]/40 bg-[#0B0D10] p-5"
              >
                <p className="font-display text-[15px] font-semibold text-[#B8C2CC]">
                  Delivery unsuccessful
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#8895A5]">
                  {submission.message}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {submission.retryable && (
                    <button
                      type="button"
                      onClick={() => void submitInquiry()}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#3D5A80] bg-[#3D5A80] px-4 py-2 text-[13px] font-semibold text-[#B8C2CC] transition-colors hover:border-[#8895A5]/60 hover:bg-[#303740] cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Retry Submission</span>
                    </button>
                  )}
                  <a
                    href={submission.mailtoUrl}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-[#8895A5]/30 px-4 py-2 text-[13px] font-medium text-[#B8C2CC] transition-colors hover:border-[#3D5A80] hover:bg-[#303740] whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email {BRAND.email}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
