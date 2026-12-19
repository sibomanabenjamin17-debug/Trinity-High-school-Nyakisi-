import { useMemo, useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import {
  ACADEMIC_PROGRAMS,
  GALLERY_ITEMS,
  UPCOMING_EVENTS,
  type GalleryCategory,
  type PageId,
} from '../data/schoolData';
import { filterGalleryItems, filterPrograms } from '../utils/schoolUtils';
import SchoolImage from '../components/SchoolImage';
import LightboxModal from '../components/LightboxModal';

interface AcademicsPageProps {
  onNavigate: (page: PageId, scrollToId?: string) => void;
}

const PROGRAM_TABS: { id: 'all' | 'olevel' | 'alevel'; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'olevel', label: 'O’Level (UCE)' },
  { id: 'alevel', label: 'A’Level (UACE)' },
];

const GALLERY_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'campus', label: 'Campus' },
  { id: 'academics', label: 'Academics' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'awards', label: 'Awards' },
  { id: 'sports', label: 'Sports' },
  { id: 'health', label: 'Health' },
];

export default function AcademicsPage({ onNavigate }: AcademicsPageProps) {
  const [programLevel, setProgramLevel] = useState<'all' | 'olevel' | 'alevel'>('all');
  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePrograms = useMemo(
    () => filterPrograms(ACADEMIC_PROGRAMS, programLevel),
    [programLevel]
  );

  const visibleGallery = useMemo(
    () => filterGalleryItems(GALLERY_ITEMS, galleryCategory),
    [galleryCategory]
  );

  return (
    <div className="bg-[#FAF8F4] text-[#1C1917]">
      {/* Page Header */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-10 lg:pt-16 lg:pb-14 border-b border-[#DDD6CB]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
              Academics &amp; Campus Life
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#1C1917]">
              Empowering Education for a Brighter Future.
            </h1>
            <p className="text-base sm:text-lg text-[#57534E] leading-relaxed">
              We follow the Uganda National Examinations Board (UNEB) curriculum across both O’Level and A’Level, nurturing every student’s academic strengths and practical talents.
            </p>
          </div>

          <div
            className="inline-flex items-center p-1 bg-[#F1EDE6] rounded-md self-start"
            role="tablist"
            aria-label="Filter academic programs"
          >
            {PROGRAM_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={programLevel === tab.id}
                onClick={() => setProgramLevel(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                  programLevel === tab.id
                    ? 'bg-white text-[#5C0F1E] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Programs */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 lg:py-16 space-y-10">
        {visiblePrograms.map((program) => (
          <article
            key={program.id}
            className="bg-[#FFFFFF] border border-[#DDD6CB] rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#EAE6DF]">
              <SchoolImage
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs text-[#57534E]">
                  <span className="font-semibold text-[#5C0F1E]">{program.code}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{program.classes}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{program.examBody}</span>
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  {program.title}
                </h2>
                <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {program.overview}
                </p>

                <div className="pt-3 border-t border-[#DDD6CB]">
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-3">
                    Core Subject Areas
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#1C1917]">
                    {program.subjects.map((subject, idx) => (
                      <li key={subject} className="flex items-baseline gap-2.5">
                        <span className="text-xs text-[#8A6A34] tabular-nums">0{idx + 1}</span>
                        <span>{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DDD6CB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#57534E] max-w-md leading-relaxed">
                  {program.outcomes}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('admissions', 'application-form')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C0F1E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Apply for {program.code}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* School Calendar & Upcoming Activities */}
      <section className="bg-[#F1EDE6] border-y border-[#DDD6CB] py-14 lg:py-16">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
              School Calendar
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
              Key Term Activities &amp; Events
            </h2>
          </div>

          <div className="divide-y divide-[#CFC6B8] border-y border-[#CFC6B8]">
            {UPCOMING_EVENTS.map((ev) => (
              <div
                key={ev.id}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
              >
                <p className="md:col-span-3 text-xs text-[#57534E]">
                  <span className="font-semibold text-[#5C0F1E]">{ev.period}</span>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span>{ev.category}</span>
                </p>
                <h3 className="md:col-span-4 font-serif text-lg font-semibold text-[#1C1917]">
                  {ev.title}
                </h3>
                <p className="md:col-span-5 text-sm text-[#57534E] leading-relaxed">
                  {ev.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Life & Photo Gallery */}
      <section id="campus-gallery" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20 scroll-mt-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
              Photo Archive
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              Life at Trinity High School
            </h2>
            <p className="text-sm sm:text-base text-[#57534E]">
              Authentic moments from classrooms, science practicals, prefect awards, athletics, fellowship, and Life Line Medical Centre. Select any photo to inspect full size.
            </p>
          </div>

          <p className="text-xs text-[#57534E] tabular-nums shrink-0">
            Showing {visibleGallery.length} of {GALLERY_ITEMS.length} photos
          </p>
        </div>

        {/* Category filter bar */}
        <div
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1EDE6] rounded-md mb-8 w-fit"
          role="tablist"
          aria-label="Filter photo gallery"
        >
          {GALLERY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={galleryCategory === tab.id}
              onClick={() => {
                setGalleryCategory(tab.id);
                setLightboxIndex(null);
              }}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                galleryCategory === tab.id
                  ? 'bg-white text-[#5C0F1E] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleGallery.map((item, idx) => (
            <figure key={item.id} className="group flex flex-col gap-2.5">
              <button
                type="button"
                aria-label={`View full photo: ${item.title}`}
                onClick={() => setLightboxIndex(idx)}
                className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#EAE6DF] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <SchoolImage
                  src={item.image}
                  alt={item.title}
                  objectPosition={item.objectPosition || 'center center'}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-md bg-black/55 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </button>
              <figcaption className="space-y-0.5">
                <p className="text-xs text-[#8A6A34] capitalize">{item.category}</p>
                <h3 className="font-serif text-base font-semibold text-[#1C1917]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#57534E] leading-relaxed">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <LightboxModal
        items={visibleGallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </div>
  );
}
