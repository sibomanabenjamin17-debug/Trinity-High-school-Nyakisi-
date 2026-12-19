import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormData,
} from '../utils/schoolUtils';
import SchoolImage from '../components/SchoolImage';

const INITIAL_CONTACT: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  subject: 'Admissions Inquiry',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmittedData({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    });
    setForm(INITIAL_CONTACT);
    setErrors({});
  };

  const copyRow = (key: string, label: string, value: string, href?: string) => (
    <div className="py-4 flex items-center justify-between gap-4">
      <div className="space-y-0.5 min-w-0">
        <p className="text-xs text-[#57534E]">{label}</p>
        {href ? (
          <a
            href={href}
            className="text-sm sm:text-base font-medium text-[#1C1917] hover:text-[#5C0F1E] break-all tabular-nums"
          >
            {value}
          </a>
        ) : (
          <p className="text-sm sm:text-base font-medium text-[#1C1917] leading-snug">{value}</p>
        )}
      </div>
      <button
        type="button"
        aria-label={`Copy ${label}`}
        onClick={() => handleCopy(key, value)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#5C0F1E] border border-[#DDD6CB] hover:border-[#5C0F1E] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        {copiedKey === key ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#5C0F1E]" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            Copy
          </>
        )}
      </button>
    </div>
  );

  return (
    <div className="bg-[#FAF8F4] text-[#1C1917]">
      {/* Page Header */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-12 lg:pt-16 lg:pb-14 border-b border-[#DDD6CB]">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
            Contact &amp; Directions
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#1C1917]">
            Visit Us in Nyakisi.
          </h1>
          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed">
            Reach out to our School Director or Head Teacher directly for admissions, campus visits, academic inquiries, or community partnerships.
          </p>
        </div>
      </section>

      {/* Main Split */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Direct Contacts & Campus Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#FFFFFF] border border-[#DDD6CB] rounded-lg px-6 py-2 divide-y divide-[#DDD6CB]">
            {copyRow(
              'director',
              'School Director (Dr. Bwango Simon)',
              SCHOOL_INFO.directorPhone,
              `tel:${SCHOOL_INFO.directorPhoneRaw}`
            )}
            {copyRow(
              'headteacher',
              'Head Teacher (Mr. Irumba Mathias)',
              SCHOOL_INFO.headTeacherPhone,
              `tel:${SCHOOL_INFO.headTeacherPhoneRaw}`
            )}
            {copyRow(
              'email',
              'Official School Email',
              SCHOOL_INFO.email,
              `mailto:${SCHOOL_INFO.email}`
            )}
            {copyRow('address', 'Campus Address', SCHOOL_INFO.address)}
          </div>

          <div className="bg-[#F1EDE6] border border-[#DDD6CB] rounded-lg p-6 space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#5C0F1E] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                  Office Hours &amp; Visiting
                </h2>
                <p className="text-sm text-[#57534E] tabular-nums">
                  {SCHOOL_INFO.officeHoursWeekday}
                </p>
                <p className="text-sm text-[#57534E] tabular-nums">
                  {SCHOOL_INFO.officeHoursSaturday}
                </p>
                <p className="text-xs text-[#57534E] pt-1">
                  Sunday: Closed (Campus Worship &amp; Rest)
                </p>
              </div>
            </div>

            <div className="aspect-[16/10] rounded-md overflow-hidden bg-[#EAE6DF]">
              <SchoolImage
                src="/src/assets/images/campus_hero.jpg"
                alt="Trinity High School, Nyakisi campus grounds overlooking Kyenjojo hills"
                className="w-full h-full object-cover"
              />
            </div>

            <a
              href={SCHOOL_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C0F1E] hover:underline"
            >
              Open Nyakisi, Kyenjojo in Google Maps
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right: Send a Message Form */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DDD6CB] rounded-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
              Send Us a Message
            </h2>
            <p className="text-sm text-[#57534E]">
              Write your question below and we will prepare your message for the school administration office.
            </p>
          </div>

          {submittedData && (
            <div
              role="status"
              className="bg-[#FAF8F4] border border-[#5C0F1E]/30 rounded-lg p-5 space-y-3 animate-fade-in"
            >
              <div className="flex items-start gap-2.5">
                <Check className="w-5 h-5 text-[#5C0F1E] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-serif text-lg font-semibold text-[#1C1917]">
                    Thank you, {submittedData.name}
                  </p>
                  <p className="text-sm text-[#57534E]">
                    Your message about <strong className="text-[#1C1917]">{submittedData.subject}</strong> is ready to send directly to {SCHOOL_INFO.email}.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={buildMailtoHref(
                    SCHOOL_INFO.email,
                    submittedData.subject,
                    `From: ${submittedData.name}\nEmail: ${submittedData.email}\n${submittedData.phone ? `Phone: ${submittedData.phone}\n` : ''}\n${submittedData.message}`
                  )}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#5C0F1E] hover:bg-[#420A15] rounded-md transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Open in Email App
                </a>
                <a
                  href={`tel:${SCHOOL_INFO.directorPhoneRaw}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917] hover:text-[#5C0F1E] tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  Or call {SCHOOL_INFO.directorPhone}
                </a>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1C1917]">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'c-err-name' : undefined}
                  placeholder="Full name"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors"
                />
                {errors.name && (
                  <p id="c-err-name" className="text-xs text-[#991B1B]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1C1917]">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'c-err-email' : undefined}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors"
                />
                {errors.email && (
                  <p id="c-err-email" className="text-xs text-[#991B1B]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#1C1917]">
                  Phone Number (optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'c-err-phone' : undefined}
                  placeholder="+256 7XX XXX XXX"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors tabular-nums"
                />
                {errors.phone && (
                  <p id="c-err-phone" className="text-xs text-[#991B1B]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#1C1917]">
                  Subject
                </label>
                <select
                  id="contact-subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors"
                >
                  <option value="Admissions Inquiry">Admissions Inquiry</option>
                  <option value="Campus Visit Request">Campus Visit Request</option>
                  <option value="Academic Programs (O'Level / A'Level)">Academic Programs (O’Level / A’Level)</option>
                  <option value="Fees Information">Fees Information</option>
                  <option value="Community / Life Line Partnership">Community / Life Line Partnership</option>
                  <option value="General Message">General Message</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1C1917]">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'c-err-message' : undefined}
                placeholder="How can Trinity High School, Nyakisi help you?"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors resize-y"
              />
              {errors.message && (
                <p id="c-err-message" className="text-xs text-[#991B1B]">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-white bg-[#5C0F1E] hover:bg-[#420A15] rounded-md transition-colors cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
