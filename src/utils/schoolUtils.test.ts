import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  calculateChecklistProgress,
  filterGalleryItems,
  filterPrograms,
  generateReferenceCode,
  isValidEmail,
  isValidPhone,
  parseRoute,
  validateApplicationForm,
  validateContactForm,
} from './schoolUtils';
import { ACADEMIC_PROGRAMS, DOCUMENT_CHECKLIST, GALLERY_ITEMS } from '../data/schoolData';

test('parseRoute resolves known routes and defaults unknown routes to home', () => {
  assert.equal(parseRoute(''), 'home');
  assert.equal(parseRoute('#/'), 'home');
  assert.equal(parseRoute('#/about'), 'about');
  assert.equal(parseRoute('#/academics?tab=gallery'), 'academics');
  assert.equal(parseRoute('#/ADMISSIONS'), 'admissions');
  assert.equal(parseRoute('#/contact'), 'contact');
  assert.equal(parseRoute('#/nonexistent'), 'home');
});

test('isValidEmail and isValidPhone handle Ugandan and international formats', () => {
  assert.equal(isValidEmail('trinityhighschoolnyakisi@gmail.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('a@b'), false);

  assert.equal(isValidPhone('+256 775 113 449'), true);
  assert.equal(isValidPhone('0772095247'), true);
  assert.equal(isValidPhone('12345'), false);
});

test('validateApplicationForm enforces required fields and allows optional email', () => {
  const emptyErrors = validateApplicationForm({
    studentName: '',
    guardianName: '',
    email: '',
    phone: '',
    entryLevel: '',
    boardingStatus: 'Boarding',
    previousSchool: '',
    notes: '',
  });
  assert.ok(emptyErrors.studentName);
  assert.ok(emptyErrors.guardianName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.entryLevel);
  assert.equal(emptyErrors.email, undefined);

  const validErrors = validateApplicationForm({
    studentName: 'Ahebwa Grace',
    guardianName: 'Tumusiime John',
    email: 'guardian@example.com',
    phone: '+256 775 113 449',
    entryLevel: 'Senior One (S.1)',
    boardingStatus: 'Boarding',
    previousSchool: 'Nyakisi Primary School',
    notes: 'Interested in science track',
  });
  assert.deepEqual(validErrors, {});
});

test('validateContactForm validates email and message length', () => {
  const errors = validateContactForm({
    name: 'A',
    email: 'bad',
    phone: '123',
    subject: 'Inquiry',
    message: 'Short',
  });
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.message);

  const ok = validateContactForm({
    name: 'Kato David',
    email: 'kato@example.com',
    phone: '+256772095247',
    subject: 'Visit request',
    message: 'Hello, we would like to visit the campus on Friday morning.',
  });
  assert.deepEqual(ok, {});
});

test('generateReferenceCode produces deterministic THS codes', () => {
  const ts = Date.UTC(2026, 5, 15, 10, 0, 0, 42);
  const code = generateReferenceCode('Kyomuhendo Ronald', ts);
  assert.match(code, /^THS-2026-KR\d{4}$/);
  assert.equal(generateReferenceCode('Solo', ts).startsWith('THS-2026-ST'), true);
});

test('filterGalleryItems filters accurately and keeps all on all category', () => {
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'all').length, GALLERY_ITEMS.length);
  const awards = filterGalleryItems(GALLERY_ITEMS, 'awards');
  assert.ok(awards.length > 0);
  assert.equal(awards.every((i) => i.category === 'awards'), true);
});

test('filterPrograms returns matching academic levels', () => {
  assert.equal(filterPrograms(ACADEMIC_PROGRAMS, 'all').length, 2);
  assert.equal(filterPrograms(ACADEMIC_PROGRAMS, 'olevel').length, 1);
  assert.equal(filterPrograms(ACADEMIC_PROGRAMS, 'alevel')[0].code, 'UACE');
});

test('calculateChecklistProgress deduplicates and tracks required items', () => {
  const p = calculateChecklistProgress(DOCUMENT_CHECKLIST, ['results-slip', 'results-slip', 'prev-report', 'bogus-id']);
  assert.equal(p.checkedCount, 2);
  assert.equal(p.requiredChecked, 2);
  assert.equal(p.requiredTotal, 4);
  assert.equal(p.percent, Math.round((2 / DOCUMENT_CHECKLIST.length) * 100));
});

test('buildMailtoHref encodes spaces with %20 instead of +', () => {
  const href = buildMailtoHref('trinityhighschoolnyakisi@gmail.com', 'Admission Inquiry', 'Hello Trinity High');
  assert.equal(href.startsWith('mailto:trinityhighschoolnyakisi@gmail.com?'), true);
  assert.equal(href.includes('Admission%20Inquiry'), true);
  assert.equal(href.includes('+'), false);
});
