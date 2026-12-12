import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Send } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatEnquiryMessage,
  getLocalTodayIso,
  validateEnquiry,
} from '../lib/utils';
import type { EnquiryFormErrors, EnquiryFormValues } from '../types';
import { Button } from './Button';
import { SectionHeading } from './SectionHeading';

export interface EnquiryFormProps {
  cafeName: string;
  whatsapp: string;
}

const INITIAL_VALUES: EnquiryFormValues = {
  name: '',
  date: '',
  time: '',
  guests: '2',
  note: '',
};

export function EnquiryForm({ cafeName, whatsapp }: EnquiryFormProps) {
  const todayIso = useMemo(() => getLocalTodayIso(), []);
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleFieldChange = (
    field: keyof EnquiryFormValues,
    value: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field as keyof EnquiryFormErrors];
      return next;
    });
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateEnquiry(values, todayIso);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl(null);
      return;
    }

    const message = formatEnquiryMessage(values, cafeName);
    const waUrl = buildWhatsAppUrl(whatsapp, message);
    setErrors({});
    setSubmittedUrl(waUrl);

    if (waUrl !== '#') {
      const link = document.createElement('a');
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const inputBase =
    'w-full rounded-xl border bg-mist px-4 py-3 text-base text-ink placeholder:text-navy/45 focus:bg-white transition-colors duration-200';

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="bg-white py-16 sm:py-24 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <SectionHeading
              id="enquiry-heading"
              title="Ask us anything"
              subtitle="Planning a group table, birthday hangout, or quick pickup? Send your details straight to our WhatsApp."
            />
            <p className="text-base text-navy/75 pt-1">
              Opens your message ready to send in WhatsApp.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2 space-y-2">
                <label
                  htmlFor="enquiry-name"
                  className="block text-base font-semibold text-navy"
                >
                  Your name{' '}
                  <span className="text-brand" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your name"
                  value={values.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? 'enquiry-name-error' : undefined
                  }
                  className={`${inputBase} ${
                    errors.name
                      ? 'border-brand ring-2 ring-brand/25'
                      : 'border-navy/15'
                  }`}
                />
                {errors.name ? (
                  <p
                    id="enquiry-name-error"
                    role="alert"
                    className="text-sm font-medium text-brand"
                  >
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="enquiry-date"
                  className="block text-base font-semibold text-navy"
                >
                  Date
                </label>
                <input
                  id="enquiry-date"
                  name="date"
                  type="date"
                  min={todayIso}
                  value={values.date}
                  onChange={(e) => handleFieldChange('date', e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={
                    errors.date ? 'enquiry-date-error' : undefined
                  }
                  className={`${inputBase} ${
                    errors.date
                      ? 'border-brand ring-2 ring-brand/25'
                      : 'border-navy/15'
                  }`}
                />
                {errors.date ? (
                  <p
                    id="enquiry-date-error"
                    role="alert"
                    className="text-sm font-medium text-brand"
                  >
                    {errors.date}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="enquiry-time"
                  className="block text-base font-semibold text-navy"
                >
                  Time
                </label>
                <input
                  id="enquiry-time"
                  name="time"
                  type="time"
                  value={values.time}
                  onChange={(e) => handleFieldChange('time', e.target.value)}
                  className={`${inputBase} border-navy/15`}
                />
              </div>

              <div className="sm:col-span-2 sm:max-w-[220px] space-y-2">
                <label
                  htmlFor="enquiry-guests"
                  className="block text-base font-semibold text-navy"
                >
                  Guests (1–12)
                </label>
                <input
                  id="enquiry-guests"
                  name="guests"
                  type="number"
                  min={1}
                  max={12}
                  inputMode="numeric"
                  value={values.guests}
                  onChange={(e) => handleFieldChange('guests', e.target.value)}
                  aria-invalid={Boolean(errors.guests)}
                  aria-describedby={
                    errors.guests ? 'enquiry-guests-error' : undefined
                  }
                  className={`${inputBase} tabular-nums ${
                    errors.guests
                      ? 'border-brand ring-2 ring-brand/25'
                      : 'border-navy/15'
                  }`}
                />
                {errors.guests ? (
                  <p
                    id="enquiry-guests-error"
                    role="alert"
                    className="text-sm font-medium text-brand"
                  >
                    {errors.guests}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="enquiry-note"
                    className="block text-base font-semibold text-navy"
                  >
                    Note
                  </label>
                  <span className="text-sm text-navy/75 tabular-nums">
                    {values.note.length} / 300
                  </span>
                </div>
                <textarea
                  id="enquiry-note"
                  name="note"
                  rows={4}
                  maxLength={300}
                  placeholder="Ask about group seating, custom orders, or anything else."
                  value={values.note}
                  onChange={(e) => handleFieldChange('note', e.target.value)}
                  aria-invalid={Boolean(errors.note)}
                  aria-describedby={
                    errors.note ? 'enquiry-note-error' : undefined
                  }
                  className={`${inputBase} resize-y ${
                    errors.note
                      ? 'border-brand ring-2 ring-brand/25'
                      : 'border-navy/15'
                  }`}
                />
                {errors.note ? (
                  <p
                    id="enquiry-note-error"
                    role="alert"
                    className="text-sm font-medium text-brand"
                  >
                    {errors.note}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="pt-1">
              <Button type="submit" variant="primary" size="lg">
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </Button>
            </div>

            {submittedUrl && submittedUrl !== '#' ? (
              <div
                role="status"
                className="pt-4 border-t border-navy/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 text-navy font-medium">
                  <CheckCircle2
                    className="h-5 w-5 text-brand shrink-0"
                    aria-hidden="true"
                  />
                  <span>Your WhatsApp message is ready.</span>
                </div>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-brand hover:text-navy underline underline-offset-4 whitespace-nowrap"
                >
                  <span>Open in WhatsApp</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
