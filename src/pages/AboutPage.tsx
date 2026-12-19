import { ArrowRight, Phone } from 'lucide-react';
import { LEADERS, SCHOOL_INFO, SCHOOL_PILLARS, type PageId } from '../data/schoolData';
import SchoolImage from '../components/SchoolImage';

interface AboutPageProps {
  onNavigate: (page: PageId, scrollToId?: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#FAF8F4] text-[#1C1917]">
      {/* Page Header */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-12 lg:pt-16 lg:pb-16 border-b border-[#DDD6CB]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
              About Trinity High School, Nyakisi
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#1C1917]">
              Educating Minds, Shaping Character, Serving Kyenjojo.
            </h1>
            <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-[60ch]">
              Located in Kasabunga Village, Nyakisi Subcounty, Katooke, Kyenjojo District, we are a private Christ-centered secondary school dedicated to academic excellence, integrity, and mutual respect.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="flex flex-col items-center text-center gap-2 p-6 bg-[#FFFFFF] border border-[#DDD6CB] rounded-lg w-full max-w-[260px]">
              <img
                src={SCHOOL_INFO.crestImage}
                alt="Trinity High School, Nyakisi crest"
                referrerPolicy="no-referrer"
                className="w-28 h-24 object-contain"
              />
              <p className="font-serif italic text-sm text-[#5C0F1E]">
                “{SCHOOL_INFO.motto}”
              </p>
              <p className="text-xs text-[#57534E] tabular-nums">
                EMIS {SCHOOL_INFO.emisNumber}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Philosophy */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl font-semibold text-[#1C1917]">
              Our Mission &amp; Educational Philosophy
            </h2>
            <p className="text-base text-[#1C1917]/90 leading-relaxed max-w-[65ch] first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#5C0F1E]">
              Our commitment is to cultivate a supportive school community where students of all backgrounds are inspired to achieve their highest potential through dedicated teaching and values-based education. At Trinity High School, Nyakisi, we promote academic excellence, integrity, and respect so graduates are prepared to contribute positively to society.
            </p>
            <p className="text-base text-[#57534E] leading-relaxed max-w-[65ch]">
              We believe education reaches beyond examination results. Alongside rigorous O’Level and A’Level instruction, our learners participate in annual free and fair student leadership elections, spiritual fellowship, athletics, and community engagement that build lifelong responsibility.
            </p>

            <blockquote className="py-6 my-6 border-y border-[#DDD6CB]">
              <p className="font-serif italic text-2xl text-[#1C1917] leading-snug">
                “{SCHOOL_INFO.faithLine}”
              </p>
              <footer className="mt-3 text-xs text-[#57534E]">
                Spiritual foundation of Trinity High School, Nyakisi
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#EAE6DF]">
              <SchoolImage
                src="/src/assets/images/contact_campus.jpg"
                alt="Trinity High School, Nyakisi students gathered outside the main classroom block"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs font-serif italic text-[#57534E]">
              Students assembling before morning classes outside the main Trinity High School block in Kasabunga Village.
            </p>
            <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#EAE6DF]">
              <SchoolImage
                src="/src/assets/images/community_clean.jpg"
                alt="Community elders and parents gathered at a school celebration"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs font-serif italic text-[#57534E]">
              Parents, local elders, and partners supporting Trinity High School learners during annual school gatherings.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="bg-[#F1EDE6] border-y border-[#DDD6CB] py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
              Governance &amp; Faculty
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917]">
              Leadership Dedicated to Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LEADERS.map((leader) => (
              <article
                key={leader.id}
                className="bg-[#FFFFFF] border border-[#DDD6CB] rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3.6] bg-[#F1EDE6]">
                  <SchoolImage
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role}`}
                    objectPosition="center top"
                    className={`w-full h-full object-cover ${
                      leader.id === 'dr-bwango-simon' ? 'object-contain mix-blend-multiply p-2' : ''
                    }`}
                  />
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div>
                    <p className="text-xs text-[#5C0F1E] font-semibold">
                      {leader.role}
                      <span aria-hidden="true" className="mx-1.5 text-[#CFC6B8]">·</span>
                      <span className="font-normal text-[#57534E]">{leader.tenure}</span>
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1">
                      {leader.name}
                    </h3>
                  </div>
                  <p className="text-sm text-[#57534E] leading-relaxed flex-1">
                    {leader.bio}
                  </p>
                  <a
                    href={`tel:${leader.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#5C0F1E] hover:underline pt-2 border-t border-[#DDD6CB] tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    {leader.phone}
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Pioneer A'Level Biology cohort */}
          <div className="bg-[#FFFFFF] border border-[#DDD6CB] rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#EAE6DF]">
              <SchoolImage
                src="/src/assets/images/gallery_9.jpg"
                alt="Trinity High School S.6 Biology Class Pioneers of 2025"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8A6A34]">
                A’Level Sciences · Class of 2025
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                S.6 Biology Class Pioneers of 2025
              </h3>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                Our pioneering Senior Six Biology cohort represents the growing strength of A’Level science education at Trinity High School, Nyakisi—studying together, preparing for UACE practicals, and setting the standard for future candidates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Summary */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SCHOOL_PILLARS.slice(0, 3).map((item) => (
            <div key={item.id} className="pt-4 border-t border-[#DDD6CB] space-y-2">
              <p className="text-xs font-semibold text-[#5C0F1E] tabular-nums">{item.number}.</p>
              <h3 className="font-serif text-xl font-semibold">{item.title}</h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{item.summary}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-[#DDD6CB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-base text-[#1C1917]">
            Ready to learn more about classes and enrollment?
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1C1917] border border-[#CFC6B8] hover:border-[#5C0F1E] hover:text-[#5C0F1E] rounded-md transition-colors cursor-pointer"
            >
              View Academics
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admissions', 'application-form')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#5C0F1E] hover:bg-[#420A15] rounded-md transition-colors cursor-pointer"
            >
              Apply for Admission
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
