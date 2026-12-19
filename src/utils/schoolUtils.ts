import type { AcademicProgram, DocumentRequirement, GalleryCategory, GalleryItem, PageId } from '../data/schoolData';

export interface ApplicationFormData {
  studentName: string;
  guardianName: string;
  email: string;
  phone: string;
  entryLevel: string;
  boardingStatus: 'Day' | 'Boarding';
  previousSchool: string;
  notes: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface SavedApplication extends ApplicationFormData {
  referenceCode: string;
  submittedAt: string;
}

const VALID_PAGES: readonly PageId[] = ['home', 'about', 'academics', 'admissions', 'contact'];

export function parseRoute(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].split('/')[0].toLowerCase().trim();
  if (VALID_PAGES.includes(cleaned as PageId)) {
    return cleaned as PageId;
  }
  return 'home';
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 9 && digits.length <= 15;
}

export function validateApplicationForm(data: ApplicationFormData): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.studentName.trim() || data.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student’s full name.';
  }
  if (!data.guardianName.trim() || data.guardianName.trim().length < 2) {
    errors.guardianName = 'Please enter a parent or guardian name.';
  }
  if (!data.phone.trim() || !isValidPhone(data.phone)) {
    errors.phone = 'Enter a valid phone number (e.g. +256 775 113 449).';
  }
  if (data.email.trim() && !isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.entryLevel.trim()) {
    errors.entryLevel = 'Please select the intended class level.';
  }
  return errors;
}

export function validateContactForm(data: ContactFormData): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!data.email.trim() || !isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (data.phone.trim() && !isValidPhone(data.phone)) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters in your message.';
  }
  return errors;
}

export function generateReferenceCode(studentName: string, timestampMs: number): string {
  const year = new Date(timestampMs).getUTCFullYear();
  const initials = studentName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase().replace(/[^A-Z]/g, '') || 'X')
    .join('')
    .padEnd(2, 'T');
  const suffix = String(Math.abs(timestampMs) % 10000).padStart(4, '0');
  return `THS-${year}-${initials}${suffix}`;
}

export function filterGalleryItems(items: GalleryItem[], category: GalleryCategory): GalleryItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function filterPrograms(
  programs: AcademicProgram[],
  level: 'all' | 'olevel' | 'alevel'
): AcademicProgram[] {
  if (level === 'all') {
    return programs;
  }
  return programs.filter((program) => program.level === level);
}

export function calculateChecklistProgress(
  requirements: DocumentRequirement[],
  checkedIds: string[]
): { checkedCount: number; totalCount: number; requiredChecked: number; requiredTotal: number; percent: number } {
  const validIds = new Set(requirements.map((r) => r.id));
  const uniqueChecked = Array.from(new Set(checkedIds)).filter((id) => validIds.has(id));
  const requiredItems = requirements.filter((r) => r.required);
  const requiredChecked = requiredItems.filter((r) => uniqueChecked.includes(r.id)).length;
  const totalCount = requirements.length;
  const percent = totalCount === 0 ? 0 : Math.round((uniqueChecked.length / totalCount) * 100);
  return {
    checkedCount: uniqueChecked.length,
    totalCount,
    requiredChecked,
    requiredTotal: requiredItems.length,
    percent,
  };
}

export function buildMailtoHref(to: string, subject: string, body: string): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${to}?${params.toString().replace(/\+/g, '%20')}`;
}
