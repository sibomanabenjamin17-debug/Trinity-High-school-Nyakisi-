import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Check, Download, Eye, FileText, Mail, Printer, Trash2 } from 'lucide-react';
import {
  ADMISSION_FORMS,
  ADMISSION_STEPS,
  ALUMNI_STORIES,
  DOCUMENT_CHECKLIST,
  SCHOOL_INFO,
  type AdmissionFormDocument,
} from '../data/schoolData';
import {
  buildMailtoHref,
  calculateChecklistProgress,
  generateReferenceCode,
  validateApplicationForm,
  type ApplicationFormData,
  type SavedApplication,
} from '../utils/schoolUtils';
import PdfPreviewModal from '../components/PdfPreviewModal';
import SchoolImage from '../components/SchoolImage';

const CHECKLIST_STORAGE_KEY = 'ths_nyakisi_checklist_v1';
const APPLICATIONS_STORAGE_KEY = 'ths_nyakisi_applications_v1';

const ENTRY_LEVELS = [
  'Senior One (S.1)',
  'Senior Two (S.2)',
  'Senior Three (S.3)',
  'Senior Four (S.4)',
  'Senior Five (S.5)',
  'Senior Six (S.6)',
];

const INITIAL_FORM: ApplicationFormData = {
  studentName: '',
  guardianName: '',
  email: '',
  phone: '',
  entryLevel: '',
  boardingStatus: 'Boarding',
  previousSchool: '',
  notes: '',
};

export default function AdmissionsPage() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [savedApplications, setSavedApplications] = useState<SavedApplication[]>(() => {
    try {
      const raw = window.localStorage.getItem(APPLICATIONS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedApplication[]) : [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState<ApplicationFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [latestSubmission, setLatestSubmission] = useState<SavedApplication | null>(null);
  const [previewDoc, setPreviewDoc] = useState<AdmissionFormDocument | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(APPLICATIONS_STORAGE_KEY, JSON.stringify(savedApplications));
    } catch {
      // ignore storage errors
    }
  }, [savedApplications]);

  const progress = useMemo(
    () => calculateChecklistProgress(DOCUMENT_CHECKLIST, checkedIds),
    [checkedIds]
  );

  const toggleDoc = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateApplicationForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const now = Date.now();
    const record: SavedApplication = {
      ...form,
      studentName: form.studentName.trim(),
      guardianName: form.guardianName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      previousSchool: form.previousSchool.trim(),
      notes: form.notes.trim(),
      referenceCode: generateReferenceCode(form.studentName, now),
      submittedAt: new Date(now).toLocaleDateString('en-UG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
    };

    setSavedApplications((prev) => [record, ...prev]);
    setLatestSubmission(record);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  const handleDeleteSaved = (code: string) => {
    setSavedApplications((prev) => prev.filter((item) => item.referenceCode !== code));
    if (latestSubmission?.referenceCode === code) {
      setLatestSubmission(null);
    }
  };

  const makeEmailLink = (app: SavedApplication) =>
    buildMailtoHref(
      SCHOOL_INFO.email,
      `Admission Application ${app.referenceCode} - ${app.studentName}`,
      [
        `Reference Code: ${app.referenceCode}`,
        `Student Name: ${app.studentName}`,
        `Intended Class: ${app.entryLevel} (${app.boardingStatus})`,
        `Parent / Guardian: ${app.guardianName}`,
        `Phone: ${app.phone}`,
        app.email ? `Email: ${app.email}` : '',
        app.previousSchool ? `Previous School: ${app.previousSchool}` : '',
        app.notes ? `Notes: ${app.notes}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );

  return (
    <div className="bg-[#FAF8F4] text-[#1C1917]">
      {/* Page Header */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-12 lg:pt-16 lg:pb-14 border-b border-[#DDD6CB]">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
            Admissions
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#1C1917]">
            Join Trinity High School Today.
          </h1>
          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed">
            We welcome Senior One through Senior Six applicants and transfer learners of all backgrounds. Follow the four simple steps below to begin enrollment.
          </p>
          <p className="text-xs text-[#57534E] tabular-nums pt-1">
            Director: <a href={`tel:${SCHOOL_INFO.directorPhoneRaw}`} className="text-[#5C0F1E] font-medium hover:underline">{SCHOOL_INFO.directorPhone}</a>
            <span aria-hidden="true" className="mx-2">·</span>
            Head Teacher: <a href={`tel:${SCHOOL_INFO.headTeacherPhoneRaw}`} className="text-[#5C0F1E] font-medium hover:underline">{SCHOOL_INFO.headTeacherPhone}</a>
          </p>
        </div>
      </section>

      {/* 4-Step Admission Process */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
            How to Enroll
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
            Admission Steps
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ADMISSION_STEPS.map((step) => (
            <article key={step.number} className="pt-5 border-t border-[#CFC6B8] space-y-2.5">
              <p className="text-xs font-semibold text-[#5C0F1E] tabular-nums">{step.number}.</p>
              <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                {step.title}
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Official Admission Forms (PDF) */}
      <section
        id="admission-forms"
        className="max-w-6xl mx-auto px-5 sm:px-8 pb-14 lg:pb-16 scroll-mt-20"
      >
        <div className="pt-12 border-t border-[#DDD6CB]">
          <div className="max-w-2xl mb-8 space-y-2">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
              Downloadable Forms
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
              Official Admission Forms
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Preview or download the official O’Level and A’Level admission letters (PDF).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ADMISSION_FORMS.map((doc) => (
              <article
                key={doc.id}
                className="bg-[#FFFFFF] border border-[#DDD6CB] rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-[#5C0F1E] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="text-xs text-[#57534E]">
                        <span className="font-semibold text-[#5C0F1E]">{doc.code}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{doc.classes}</span>
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
                        {doc.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-[#57534E] leading-relaxed">
                    {doc.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#DDD6CB]">
                  <a
                    href={doc.fileUrl}
                    download={doc.fileName}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#5C0F1E] hover:bg-[#420A15] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Download PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(doc)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#1C1917] bg-[#FAF8F4] hover:bg-[#F1EDE6] border border-[#CFC6B8] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    Preview Form
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Document Checklist + Application Form */}
      <section
        id="application-form"
        className="bg-[#F1EDE6] border-y border-[#DDD6CB] py-16 lg:py-20 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Interactive Document Checklist */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#DDD6CB] rounded-lg p-6 sm:p-8 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
                Prepare Before Visiting
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                Document Checklist
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Tick off items as you gather them for the placement interview. Progress saves automatically in your browser.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#DDD6CB]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1C1917] tabular-nums" data-testid="checklist-count">
                  {progress.checkedCount} of {progress.totalCount} prepared
                </span>
                <span className="text-[#57534E] tabular-nums">
                  {progress.requiredChecked}/{progress.requiredTotal} required
                </span>
              </div>

              <div className="h-1.5 w-full bg-[#F1EDE6] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#5C0F1E] transition-all duration-200"
                  style={{ width: `${progress.percent}%` }}
                />
              </div>

              <ul className="divide-y divide-[#DDD6CB]/70">
                {DOCUMENT_CHECKLIST.map((doc) => {
                  const isChecked = checkedIds.includes(doc.id);
                  return (
                    <li key={doc.id} className="py-3 first:pt-1 last:pb-1">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleDoc(doc.id)}
                          className="mt-1 h-4 w-4 accent-[#5C0F1E] rounded shrink-0"
                        />
                        <span className="space-y-0.5">
                          <span
                            className={`block text-sm font-medium ${
                              isChecked ? 'line-through text-[#57534E]' : 'text-[#1C1917]'
                            }`}
                          >
                            {doc.label}
                          </span>
                          <span className="block text-xs text-[#57534E]">
                            {doc.required ? 'Required' : 'Recommended'}
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            {doc.note}
                          </span>
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-3 border-t border-[#DDD6CB] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C0F1E] hover:underline cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  Print checklist
                </button>
                {checkedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedIds([])}
                    className="text-xs text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                  >
                    Clear ticks
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right: Application Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#DDD6CB] rounded-lg p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
                  Online Registration
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  Application Inquiry Form
                </h2>
                <p className="text-sm text-[#57534E]">
                  Fill in the student and guardian details to create a printable admission slip and send your inquiry to the school office.
                </p>
              </div>

              {latestSubmission && (
                <div
                  role="status"
                  className="bg-[#FAF8F4] border border-[#5C0F1E]/30 rounded-lg p-5 space-y-3 animate-fade-in"
                >
                  <div className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#5C0F1E] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="font-serif text-lg font-semibold text-[#1C1917]">
                        Application Saved — {latestSubmission.referenceCode}
                      </p>
                      <p className="text-sm text-[#57534E]">
                        Thank you, {latestSubmission.guardianName}. Your inquiry for{' '}
                        <strong className="text-[#1C1917]">{latestSubmission.studentName}</strong> ({latestSubmission.entryLevel}, {latestSubmission.boardingStatus}) has been saved.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={makeEmailLink(latestSubmission)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#5C0F1E] hover:bg-[#420A15] rounded-md transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Send Copy to School Email
                    </a>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917] hover:text-[#5C0F1E] cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                      Print slip
                    </button>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="app-student-name" className="block text-xs font-semibold text-[#1C1917]">
                      Student Full Name *
                    </label>
                    <input
                      id="app-student-name"
                      type="text"
                      value={form.studentName}
                      onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                      aria-invalid={Boolean(errors.studentName)}
                      aria-describedby={errors.studentName ? 'err-student-name' : undefined}
                      placeholder="e.g. Ahebwa Grace"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors"
                    />
                    {errors.studentName && (
                      <p id="err-student-name" className="text-xs text-[#991B1B]">
                        {errors.studentName}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="app-guardian-name" className="block text-xs font-semibold text-[#1C1917]">
                      Parent / Guardian Name *
                    </label>
                    <input
                      id="app-guardian-name"
                      type="text"
                      value={form.guardianName}
                      onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                      aria-invalid={Boolean(errors.guardianName)}
                      aria-describedby={errors.guardianName ? 'err-guardian-name' : undefined}
                      placeholder="e.g. Tumusiime John"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors"
                    />
                    {errors.guardianName && (
                      <p id="err-guardian-name" className="text-xs text-[#991B1B]">
                        {errors.guardianName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="app-phone" className="block text-xs font-semibold text-[#1C1917]">
                      Phone Number *
                    </label>
                    <input
                      id="app-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'err-phone' : undefined}
                      placeholder="+256 775 113 449"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors tabular-nums"
                    />
                    {errors.phone && (
                      <p id="err-phone" className="text-xs text-[#991B1B]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="app-email" className="block text-xs font-semibold text-[#1C1917]">
                      Email Address (optional)
                    </label>
                    <input
                      id="app-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      placeholder="parent@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors"
                    />
                    {errors.email && (
                      <p id="err-email" className="text-xs text-[#991B1B]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="app-level" className="block text-xs font-semibold text-[#1C1917]">
                      Intended Class Level *
                    </label>
                    <select
                      id="app-level"
                      value={form.entryLevel}
                      onChange={(e) => setForm({ ...form, entryLevel: e.target.value })}
                      aria-invalid={Boolean(errors.entryLevel)}
                      aria-describedby={errors.entryLevel ? 'err-level' : undefined}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors"
                    >
                      <option value="">Select class level</option>
                      {ENTRY_LEVELS.map((level) => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>
                    {errors.entryLevel && (
                      <p id="err-level" className="text-xs text-[#991B1B]">
                        {errors.entryLevel}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-semibold text-[#1C1917]">
                      Enrollment Preference
                    </span>
                    <div className="grid grid-cols-2 gap-2 p-1 bg-[#F1EDE6] rounded-md">
                      {(['Boarding', 'Day'] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setForm({ ...form, boardingStatus: status })}
                          className={`py-2 text-xs font-semibold rounded transition-colors cursor-pointer ${
                            form.boardingStatus === status
                              ? 'bg-white text-[#5C0F1E] shadow-xs'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="app-prev-school" className="block text-xs font-semibold text-[#1C1917]">
                    Previous School (optional)
                  </label>
                  <input
                    id="app-prev-school"
                    type="text"
                    value={form.previousSchool}
                    onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                    placeholder="Name of primary or previous secondary school"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="app-notes" className="block text-xs font-semibold text-[#1C1917]">
                    Additional Notes or Questions (optional)
                  </label>
                  <textarea
                    id="app-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Preferred subjects, transfer term, or interview date questions..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#CFC6B8] rounded-md focus:bg-white focus:border-[#5C0F1E] transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-white bg-[#5C0F1E] hover:bg-[#420A15] rounded-md transition-colors cursor-pointer"
                >
                  Submit Application Inquiry
                </button>
              </form>
            </div>

            {/* Saved inquiries persisted in localStorage */}
            {savedApplications.length > 0 && (
              <div className="bg-[#FFFFFF] border border-[#DDD6CB] rounded-lg p-6 space-y-4">
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  Saved Applications ({savedApplications.length})
                </h3>
                <ul className="divide-y divide-[#DDD6CB]">
                  {savedApplications.map((app) => (
                    <li key={app.referenceCode} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-0.5 text-sm">
                        <p className="font-semibold text-[#1C1917]">
                          {app.studentName}
                          <span className="ml-2 font-sans text-xs font-normal text-[#5C0F1E] tabular-nums">
                            {app.referenceCode}
                          </span>
                        </p>
                        <p className="text-xs text-[#57534E]">
                          {app.entryLevel} · {app.boardingStatus} · Guardian: {app.guardianName} · Saved {app.submittedAt}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <a
                          href={makeEmailLink(app)}
                          className="text-xs font-semibold text-[#5C0F1E] hover:underline whitespace-nowrap"
                        >
                          Email Office
                        </a>
                        <button
                          type="button"
                          aria-label={`Remove application ${app.referenceCode}`}
                          onClick={() => handleDeleteSaved(app.referenceCode)}
                          className="inline-flex items-center justify-center w-8 h-8 rounded text-[#57534E] hover:text-[#991B1B] hover:bg-[#FAF8F4] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full Alumni Success Stories */}
      <section id="alumni-stories" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20 scroll-mt-20">
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
            Alumni Success Stories
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
            From Nyakisi to Higher Education
          </h2>
          <p className="text-base text-[#57534E]">
            Hear how former Trinity High School students are excelling across healthcare, public health, and engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ALUMNI_STORIES.map((alumni) => (
            <article
              key={alumni.id}
              className="bg-[#FFFFFF] border border-[#DDD6CB] rounded-lg overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3.5] bg-[#EAE6DF]">
                <SchoolImage
                  src={alumni.image}
                  alt={alumni.name}
                  objectPosition={alumni.objectPosition}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-2.5 flex-1">
                <p className="text-xs text-[#57534E]">
                  <span className="font-semibold text-[#5C0F1E]">{alumni.path}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{alumni.institution}</span>
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  {alumni.name}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {alumni.story}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PdfPreviewModal document={previewDoc} onClose={() => setPreviewDoc(null)} />
    </div>
  );
}
