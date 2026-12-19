import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SCHOOL_INFO, type PageId } from '../data/schoolData';

interface SiteHeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId, scrollToId?: string) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'academics', label: 'Academics' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'contact', label: 'Contact' },
];

export default function SiteHeader({ activePage, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId, scrollToId?: string) => {
    setMobileOpen(false);
    onNavigate(page, scrollToId);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#DDD6CB]">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-8 flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#/home"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="flex items-center gap-2 sm:gap-2.5 text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
        >
          <img
            src={SCHOOL_INFO.crestImage}
            alt="Trinity High School, Nyakisi crest"
            referrerPolicy="no-referrer"
            className="w-8 h-7 sm:w-9 sm:h-8 object-contain shrink-0"
          />
          <span className="font-serif text-[0.95rem] sm:text-lg md:text-base lg:text-lg font-semibold tracking-tight leading-none">
            Trinity High School, Nyakisi
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-4 lg:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#/${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#5C0F1E]'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#5C0F1E] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('admissions', 'application-form')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white bg-[#5C0F1E] hover:bg-[#420A15] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Apply Now
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#1C1917] hover:bg-[#F1EDE6] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#FAF8F4] border-b border-[#DDD6CB] px-5 pt-2 pb-5 shadow-lg"
        >
          <div className="flex flex-col divide-y divide-[#DDD6CB]/70">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#/${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  className={`py-3.5 text-base font-medium flex items-center justify-between ${
                    isActive ? 'text-[#5C0F1E]' : 'text-[#1C1917]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-sans text-[#5C0F1E]">Current</span>}
                </a>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => handleNav('admissions', 'application-form')}
            className="mt-4 w-full py-3 text-sm font-semibold text-white bg-[#5C0F1E] hover:bg-[#420A15] rounded-md transition-colors cursor-pointer"
          >
            Apply Now
          </button>
        </nav>
      )}
    </header>
  );
}
