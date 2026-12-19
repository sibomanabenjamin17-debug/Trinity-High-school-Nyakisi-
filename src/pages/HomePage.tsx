import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Phone, Play } from 'lucide-react';
import {
  ALUMNI_STORIES,
  HERO_SLIDES,
  LEADERS,
  SCHOOL_INFO,
  SCHOOL_PILLARS,
  type PageId,
} from '../data/schoolData';
import SchoolImage from '../components/SchoolImage';

interface HomePageProps {
  onNavigate: (page: PageId, scrollToId?: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const [leaderIndex, setLeaderIndex] = useState(0);
  const [leaderPaused, setLeaderPaused] = useState(false);

  useEffect(() => {
    if (heroPaused) return;
    const id = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [heroPaused]);

  useEffect(() => {
    if (leaderPaused) return;
    const id = window.setInterval(() => {
      setLeaderIndex((prev) => (prev + 1) % LEADERS.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [leaderPaused]);

  const currentSlide = HERO_SLIDES[heroIndex];
  const currentLeader = LEADERS[leaderIndex];

  return (
    <div className="bg-[#FAF8F4] text-[#1C1917]">
      {/* 1. Institutional Hero Split */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3.5">
                <img
                  src={SCHOOL_INFO.crestImage}
                  alt="Trinity High School, Nyakisi official crest"
                  referrerPolicy="no-referrer"
                  className="w-14 h-12 object-contain shrink-0"
                />
                <p className="text-xs font-medium text-[#57534E] leading-snug">
                  Kasabunga Village, Nyakisi Subcounty
                  <br />
                  Kyenjojo District, Western Uganda
                </p>
              </div>

              <h1 className="font-serif text-[clamp(2.5rem,4.5vw,3.9rem)] font-semibold leading-[1.06] tracking-tight text-[#1C1917]">
                Quest for the Highest.
              </h1>

              <p className="text-base sm:text-[1.0625rem] text-[#57534E] leading-relaxed max-w-[46ch]">
                Trinity High School, Nyakisi welcomes students of all backgrounds into a Christ-centered secondary school committed to O’Level and A’Level excellence, discipline, and community care.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('admissions', 'application-form')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#5C0F1E] hover:bg-[#420A15] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  Apply for Admission
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#/academics"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('academics');
                  }}
                  className="text-sm font-semibold text-[#1C1917] hover:text-[#5C0F1E] underline underline-offset-4 decoration-[#DDD6CB] hover:decoration-[#5C0F1E] transition-colors whitespace-nowrap"
                >
                  Explore Academics
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#DDD6CB] text-xs text-[#57534E] leading-relaxed">
              <p className="font-serif italic text-sm text-[#1C1917] mb-1">
                “{SCHOOL_INFO.faithLine}”
              </p>
              <p>O’Level (UCE) · A’Level (UACE) · Day &amp; Boarding</p>
            </div>
          </div>

          {/* Right Animated Campus Showcase */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-lg overflow-hidden bg-[#E7E1D7]">
              <div
                key={currentSlide.id}
                className={`w-full h-full ${heroPaused ? '' : 'animate-ken-burns'}`}
              >
                <SchoolImage
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  objectPosition={currentSlide.objectPosition}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-4 text-white">
                <p className="text-xs sm:text-sm leading-snug max-w-md text-white/95">
                  {currentSlide.caption}
                </p>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous campus photo"
                    onClick={() => setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-black/45 hover:bg-[#5C0F1E] text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={heroPaused ? 'Play slideshow' : 'Pause slideshow'}
                    onClick={() => setHeroPaused((p) => !p)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-black/45 hover:bg-[#5C0F1E] text-white transition-colors cursor-pointer"
                  >
                    {heroPaused ? <Play className="w-3.5 h-3.5" aria-hidden="true" /> : <Pause className="w-3.5 h-3.5" aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    aria-label="Next campus photo"
                    onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-black/45 hover:bg-[#5C0F1E] text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs text-[#57534E] tabular-nums">
              <span>Campus View {heroIndex + 1} of {HERO_SLIDES.length}</span>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose campus photo">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === heroIndex}
                    aria-label={`Show photo ${idx + 1}`}
                    onClick={() => setHeroIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      idx === heroIndex ? 'w-6 bg-[#5C0F1E]' : 'w-2 bg-[#CFC6B8] hover:bg-[#8A6A34]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Operational Utility Ribbon */}
      <section aria-label="Key school details" className="border-y border-[#DDD6CB] bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="text-xs text-[#57534E] mb-1">Location</p>
            <p className="font-medium text-[#1C1917]">{SCHOOL_INFO.locationShort}</p>
          </div>
          <div>
            <p className="text-xs text-[#57534E] mb-1">Programs</p>
            <p className="font-medium text-[#1C1917]">O’Level (UCE) · A’Level (UACE)</p>
          </div>
          <div>
            <p className="text-xs text-[#57534E] mb-1">Office Hours</p>
            <p className="font-medium text-[#1C1917] tabular-nums">{SCHOOL_INFO.officeHoursWeekday}</p>
          </div>
          <div>
            <p className="text-xs text-[#57534E] mb-1">Director’s Line</p>
            <a
              href={`tel:${SCHOOL_INFO.directorPhoneRaw}`}
              className="font-medium text-[#5C0F1E] hover:underline tabular-nums"
            >
              {SCHOOL_INFO.directorPhone}
            </a>
          </div>
        </div>
      </section>

      {/* 3. Leadership Spotlight (Animated Director & Head Teacher Showcase) */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#DDD6CB]">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
              School Leadership
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              Guided by Experienced Educators
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center p-1 bg-[#F1EDE6] rounded-md" role="tablist" aria-label="Select school leader">
              {LEADERS.map((leader, idx) => (
                <button
                  key={leader.id}
                  type="button"
                  role="tab"
                  aria-selected={leaderIndex === idx}
                  onClick={() => {
                    setLeaderIndex(idx);
                    setLeaderPaused(true);
                  }}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap cursor-pointer ${
                    leaderIndex === idx
                      ? 'bg-white text-[#5C0F1E] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {leader.role}
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label={leaderPaused ? 'Auto-rotate leadership profiles' : 'Pause leadership rotation'}
              onClick={() => setLeaderPaused((p) => !p)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DDD6CB] text-[#57534E] hover:text-[#5C0F1E] hover:border-[#5C0F1E] transition-colors cursor-pointer"
            >
              {leaderPaused ? <Play className="w-3.5 h-3.5" aria-hidden="true" /> : <Pause className="w-3.5 h-3.5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          key={currentLeader.id}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center animate-fade-in"
        >
          <div className="lg:col-span-5">
            <div className="aspect-square w-full max-w-[440px] mx-auto lg:mx-0 rounded-lg overflow-hidden bg-[#F1EDE6] border border-[#DDD6CB]">
              <div className={`w-full h-full ${leaderPaused ? '' : 'animate-ken-burns'}`}>
                <SchoolImage
                  src={currentLeader.image}
                  alt={`${currentLeader.name}, ${currentLeader.role} of Trinity High School, Nyakisi`}
                  objectPosition="center top"
                  className={`w-full h-full object-cover ${
                    currentLeader.id === 'dr-bwango-simon' ? 'mix-blend-multiply scale-[0.96] rounded-md' : ''
                  }`}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#5C0F1E]">
                {currentLeader.role}
                <span aria-hidden="true" className="mx-2 text-[#CFC6B8]">·</span>
                <span className="text-[#57534E] font-normal">{currentLeader.tenure}</span>
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                {currentLeader.name}
              </h3>
            </div>

            <p className="text-base text-[#57534E] leading-relaxed max-w-[60ch]">
              {currentLeader.bio}
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[#DDD6CB]">
              {currentLeader.focusAreas.map((area, i) => (
                <div key={area}>
                  <dt className="text-xs text-[#8A6A34] tabular-nums mb-1">0{i + 1}</dt>
                  <dd className="text-sm font-medium text-[#1C1917] leading-snug">{area}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href={`tel:${currentLeader.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C0F1E] hover:underline tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {currentLeader.phone}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1C1917] hover:text-[#5C0F1E] transition-colors cursor-pointer"
              >
                Read about our school
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Six School Pillars */}
      <section className="bg-[#F1EDE6] border-y border-[#DDD6CB] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
              Our Foundation
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              Six Pillars of Trinity High School
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed">
              Everything on campus — from classroom rigor to spiritual fellowship and student healthcare — works together to nurture capable, compassionate young leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {SCHOOL_PILLARS.map((pillar) => (
              <article key={pillar.id} className="pt-5 border-t border-[#CFC6B8] space-y-2.5">
                <p className="text-xs font-semibold text-[#5C0F1E] tabular-nums">{pillar.number}.</p>
                <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#1C1917]/85 leading-relaxed">
                  {pillar.summary}
                </p>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {pillar.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Life Line Medical Center & Campus Highlights */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-24 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
              Health Partner
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              Life Line Medical Centre
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed max-w-[54ch]">
              Life Line Medical Centre is our school hospital, dedicated to providing efficient, accessible healthcare services to Trinity High School students as well as families across the surrounding Nyakisi community.
            </p>
            <p className="text-sm text-[#57534E] leading-relaxed max-w-[54ch]">
              By pairing education with dependable local healthcare, parents have peace of mind knowing student well-being and academic success are supported every day.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('academics', 'campus-gallery')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C0F1E] hover:underline cursor-pointer"
              >
                View campus &amp; clinic gallery
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[4/3] col-span-2 rounded-lg overflow-hidden bg-[#EAE6DF]">
              <SchoolImage
                src="/src/assets/images/lifeline_health.jpg"
                alt="Life Line Medical Centre exterior building"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#EAE6DF]">
              <SchoolImage
                src="/src/assets/images/lifeline_partner.jpg"
                alt="Clean waiting lounge inside Life Line Medical Centre"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#EAE6DF]">
              <SchoolImage
                src="/src/assets/images/community_pillar.jpg"
                alt="Students proudly holding Certificates of Merit on the sports field"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Alumni Success Preview */}
        <div className="pt-12 border-t border-[#DDD6CB]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
                Alumni Outcomes
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
                Where Our Graduates Go
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('admissions', 'alumni-stories')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5C0F1E] hover:underline whitespace-nowrap cursor-pointer"
            >
              Read full stories
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ALUMNI_STORIES.map((alumni) => (
              <article key={alumni.id} className="space-y-4">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#EAE6DF]">
                  <SchoolImage
                    src={alumni.image}
                    alt={alumni.name}
                    objectPosition={alumni.objectPosition}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-[#57534E]">
                    {alumni.path}
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    {alumni.institution}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                    {alumni.name}
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed line-clamp-3">
                    {alumni.story}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Closing Heritage Maroon CTA Band */}
      <section className="bg-[#5C0F1E] text-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="font-serif italic text-base text-[#E6D5B8]">
              “{SCHOOL_INFO.motto}”
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
              Join Our School Community Today
            </h2>
            <p className="text-base text-white/85 leading-relaxed">
              Submit an admission inquiry or schedule a visit to experience life at Trinity High School, Nyakisi in Kyenjojo District.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('admissions', 'application-form')}
              className="px-6 py-3 text-sm font-semibold bg-white text-[#5C0F1E] hover:bg-[#F1EDE6] rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Start Application
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 text-sm font-semibold text-white border border-white/40 hover:border-white hover:bg-white/10 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Contact Office
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
