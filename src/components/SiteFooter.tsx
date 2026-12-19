import { SCHOOL_INFO, type PageId } from '../data/schoolData';

interface SiteFooterProps {
  onNavigate: (page: PageId, scrollToId?: string) => void;
}

const LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'academics', label: 'Academics & Gallery' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'contact', label: 'Contact & Visit' },
];

export default function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="bg-[#F1EDE6] border-t border-[#DDD6CB] text-[#1C1917]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#DDD6CB]">
          {/* School Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={SCHOOL_INFO.crestImage}
                alt="Trinity High School, Nyakisi crest"
                referrerPolicy="no-referrer"
                className="w-12 h-11 object-contain shrink-0"
              />
              <div>
                <p className="font-serif text-xl font-semibold leading-tight text-[#1C1917]">
                  {SCHOOL_INFO.name}
                </p>
                <p className="text-sm font-serif italic text-[#5C0F1E]">
                  “{SCHOOL_INFO.motto}”
                </p>
              </div>
            </div>
            <p className="text-sm text-[#57534E] leading-relaxed max-w-sm">
              Christ-centered secondary education serving learners of all backgrounds in Kasabunga Village, Nyakisi Subcounty, Katooke, Kyenjojo District, Western Uganda.
            </p>
            <p className="text-xs text-[#57534E] tabular-nums">
              EMIS {SCHOOL_INFO.emisNumber}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#57534E]">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#/${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-[#1C1917] hover:text-[#5C0F1E] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#57534E]">
              Contact Office
            </h2>
            <div className="space-y-2 text-sm text-[#57534E]">
              <p>{SCHOOL_INFO.address}</p>
              <p className="tabular-nums">
                Director:{' '}
                <a href={`tel:${SCHOOL_INFO.directorPhoneRaw}`} className="text-[#1C1917] hover:text-[#5C0F1E] font-medium">
                  {SCHOOL_INFO.directorPhone}
                </a>
              </p>
              <p className="tabular-nums">
                Head Teacher:{' '}
                <a href={`tel:${SCHOOL_INFO.headTeacherPhoneRaw}`} className="text-[#1C1917] hover:text-[#5C0F1E] font-medium">
                  {SCHOOL_INFO.headTeacherPhone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="text-[#5C0F1E] hover:underline break-all font-medium"
                >
                  {SCHOOL_INFO.email}
                </a>
              </p>
              <p className="text-xs pt-1 tabular-nums">
                {SCHOOL_INFO.officeHoursWeekday}
                <span aria-hidden="true" className="mx-1.5">·</span>
                {SCHOOL_INFO.officeHoursSaturday}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#57534E]">
          <p>© {new Date().getFullYear()} {SCHOOL_INFO.name}. All rights reserved.</p>
          <p>{SCHOOL_INFO.faithLine}</p>
        </div>
      </div>
    </footer>
  );
}
