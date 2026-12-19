export type PageId = 'home' | 'about' | 'academics' | 'admissions' | 'contact';

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  tenure: string;
  phone: string;
  bio: string;
  focusAreas: string[];
  image: string;
  objectPosition: string;
}

export interface PillarItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  image?: string;
}

export interface AcademicProgram {
  id: string;
  level: 'olevel' | 'alevel';
  code: string;
  title: string;
  examBody: string;
  classes: string;
  overview: string;
  subjects: string[];
  outcomes: string;
  image: string;
}

export interface AdmissionStep {
  number: string;
  title: string;
  description: string;
}

export interface DocumentRequirement {
  id: string;
  label: string;
  note: string;
  required: boolean;
}

export interface AlumniStory {
  id: string;
  name: string;
  path: string;
  institution: string;
  story: string;
  image: string;
  objectPosition: string;
}

export type GalleryCategory = 'all' | 'campus' | 'academics' | 'leadership' | 'awards' | 'sports' | 'health';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  image: string;
  objectPosition?: string;
}

export interface TermEvent {
  id: string;
  period: string;
  title: string;
  category: string;
  description: string;
}

export const SCHOOL_INFO = {
  name: 'Trinity High School, Nyakisi',
  shortName: 'Trinity High School',
  motto: 'Quest for the Highest',
  faithLine: 'Great is the Almighty God that we serve through Jesus Christ.',
  locationShort: 'Nyakisi, Kyenjojo District',
  address: 'Kasabunga Village, Nyakisi Subcounty, Katooke, Kyenjojo District, Western Uganda',
  email: 'trinityhighschoolnyakisi@gmail.com',
  directorPhone: '+256 775 113 449',
  directorPhoneRaw: '+256775113449',
  headTeacherPhone: '+256 772 095 247',
  headTeacherPhoneRaw: '+256772095247',
  officeHoursWeekday: 'Mon – Fri: 8:00 AM – 5:00 PM',
  officeHoursSaturday: 'Saturday: 1:00 PM – 5:00 PM',
  emisNumber: '488046',
  crestImage: '/src/assets/images/school_crest.png',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nyakisi+Katooke+Kyenjojo+District+Uganda',
};

export interface AdmissionFormDocument {
  id: 'olevel' | 'alevel';
  code: string;
  title: string;
  classes: string;
  description: string;
  fileUrl: string;
  fileName: string;
}

export const ADMISSION_FORMS: AdmissionFormDocument[] = [
  {
    id: 'olevel',
    code: 'UCE',
    title: 'O’Level Admission Letter',
    classes: 'Senior 1 – Senior 4',
    description:
      'Official Trinity High School, Nyakisi admission letter detailing S.1–S.4 tuition, uniforms, other termly fees, physical items, and Centenary Bank account details.',
    fileUrl: '/assets/aistudio/O_level_admission_form_14edd016.pdf',
    fileName: 'Trinity_High_School_O_Level_Admission_Form.pdf',
  },
  {
    id: 'alevel',
    code: 'UACE',
    title: 'A’Level Admission Letter',
    classes: 'Senior 5 – Senior 6',
    description:
      'Official Trinity High School, Nyakisi admission letter detailing S.5–S.6 tuition, complete uniform set (including coat and tie), lab fees, physical items, and bank details.',
    fileUrl: '/assets/aistudio/A_level_admission_form_fea74216.pdf',
    fileName: 'Trinity_High_School_A_Level_Admission_Form.pdf',
  },
];

export const HERO_SLIDES = [
  {
    id: 'campus-assembly',
    image: '/src/assets/images/contact_campus.jpg',
    caption: 'Morning assembly outside the main classroom block at Trinity High School, Nyakisi.',
    alt: 'Students gathered in front of Trinity High School, Nyakisi campus building',
    objectPosition: 'center 22%',
  },
  {
    id: 'student-leaders',
    image: '/src/assets/images/achievements_banner.png',
    caption: 'Student choir and prefects representing Trinity High School in formal navy uniform.',
    alt: 'Trinity High School student leaders standing together in formal uniform during a school ceremony',
    objectPosition: 'center 30%',
  },
  {
    id: 'merit-award',
    image: '/src/assets/images/gallery_3.jpg',
    caption: 'Recognizing excellence with Certificates of Merit overlooking the hills of Kyenjojo.',
    alt: 'Student smiling while holding a Trinity High School Certificate of Merit',
    objectPosition: 'center 22%',
  },
  {
    id: 'lifeline-clinic',
    image: '/src/assets/images/lifeline_health.jpg',
    caption: 'Life Line Medical Centre — dedicated healthcare for students and the Nyakisi community.',
    alt: 'Exterior view of Life Line Medical Centre serving Trinity High School and the surrounding community',
    objectPosition: 'center 45%',
  },
];

export const LEADERS: LeaderProfile[] = [
  {
    id: 'dr-bwango-simon',
    name: 'Dr. Bwango Simon',
    role: 'School Director',
    tenure: '15+ Years in Education Leadership',
    phone: '+256 775 113 449',
    bio: 'With over 15 years of experience in education leadership, Dr. Bwango Simon is dedicated to nurturing young minds and building a strong, inclusive school community anchored in excellence. He actively promotes partnerships across Nyakisi and Kyenjojo District so students grow into responsible, proactive citizens.',
    focusAreas: ['School Vision & Governance', 'Community Partnerships', 'Student Welfare & Growth'],
    image: '/src/assets/images/director_bwango.jpeg',
    objectPosition: 'center 18%',
  },
  {
    id: 'mr-irumba-mathias',
    name: 'Mr. Irumba Mathias',
    role: 'Head Teacher',
    tenure: '10+ Years of Dedicated Leadership',
    phone: '+256 772 095 247',
    bio: 'For over a decade, Mr. Irumba Mathias has guided students and staff toward academic excellence, discipline, and strong moral values. His day-to-day leadership has played a central role in shaping the school’s growth, examination preparedness, and supportive campus culture.',
    focusAreas: ['Academic Standards & UNEB Prep', 'Student Discipline & Mentorship', 'Faculty Development'],
    image: '/src/assets/images/headteacher_irumba.png',
    objectPosition: 'center 20%',
  },
];

export const SCHOOL_PILLARS: PillarItem[] = [
  {
    id: 'academic-excellence',
    number: '01',
    title: 'Academic Excellence',
    summary: 'High-quality O’Level (UCE) and A’Level (UACE) education preparing students for university and career success.',
    detail: 'Grounded in the national UNEB curriculum across sciences, humanities, mathematics, languages, and information technology.',
  },
  {
    id: 'inclusive-community',
    number: '02',
    title: 'Inclusive Community',
    summary: 'We welcome students of all backgrounds, fostering diversity, mutual respect, and unity across campus.',
    detail: 'Every learner is supported with individual attention inside a caring environment where no student is left behind.',
  },
  {
    id: 'spirituality',
    number: '03',
    title: 'Christ-Centered Values',
    summary: 'Our school embraces spiritual growth in all spheres, nurturing character, integrity, and service.',
    detail: 'Guided by our Christian foundation, we encourage young people to live with humility, purpose, and compassion.',
  },
  {
    id: 'health-wellbeing',
    number: '04',
    title: 'Student Health & Care',
    summary: 'Life Line Medical Centre serves as our partner school hospital for timely, quality medical attention.',
    detail: 'Supporting both students and surrounding families in Nyakisi so good health sustains steady learning.',
  },
  {
    id: 'student-leadership',
    number: '05',
    title: 'Democratic Student Leadership',
    summary: 'Each year, students elect their own prefects and leaders through free and fair school elections.',
    detail: 'Building civic confidence, public speaking, and accountability among young leaders preparing for a dynamic world.',
  },
  {
    id: 'facilities-life',
    number: '06',
    title: 'Holistic Campus Life',
    summary: 'Classrooms, science practical spaces, school library, fellowship gatherings, and competitive athletics.',
    detail: 'Balancing rigorous classroom study with football, choir, debates, merit awards, and community service.',
  },
];

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'olevel-uce',
    level: 'olevel',
    code: 'UCE',
    title: 'O’Level Section (Senior 1 – Senior 4)',
    examBody: 'Uganda National Examinations Board',
    classes: 'S.1, S.2, S.3 & S.4',
    overview:
      'Our Ordinary Level program offers a broad, balanced curriculum that equips learners with foundational knowledge, practical problem-solving skills, and strong values for higher education and future careers.',
    subjects: [
      'Mathematics',
      'English Language',
      'Physics, Chemistry & Biology',
      'History & Geography',
      'Christian Religious Education',
      'Information Technology',
    ],
    outcomes: 'Prepares candidates for the Uganda Certificate of Education (UCE) with structured mock exams, guided revision, and hands-on practical sessions.',
    image: '/src/assets/images/academics_olevel.jpg',
  },
  {
    id: 'alevel-uace',
    level: 'alevel',
    code: 'UACE',
    title: 'A’Level Section (Senior 5 – Senior 6)',
    examBody: 'Uganda National Examinations Board',
    classes: 'S.5 & S.6',
    overview:
      'Our Advanced Level section develops critical thinking, independent research, creativity, and clear communication across both Science and Arts combinations to prepare graduates for university degrees and professional training.',
    subjects: [
      'Biology, Chemistry & Physics',
      'Principal & Subsidiary Mathematics',
      'Literature in English',
      'History & Geography',
      'Economics & Entrepreneurship',
      'Information & Communication Technology',
    ],
    outcomes: 'Prepares graduates for the Uganda Advanced Certificate of Education (UACE) and competitive admission to Ugandan universities.',
    image: '/src/assets/images/science_lab_clean.jpg',
  },
];

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    number: '01',
    title: 'Application Form',
    description:
      'Complete and submit the official application form directly below on this website or pick up a printed copy from the school office in Nyakisi.',
  },
  {
    number: '02',
    title: 'Documentation',
    description:
      'Provide your academic transcripts or PLE / UCE results slip, previous school report, birth certificate, and recommendation letters.',
  },
  {
    number: '03',
    title: 'Interview & Assessment',
    description:
      'Attend a friendly placement interview and readiness assessment with the Head Teacher’s office to ensure the right class placement.',
  },
  {
    number: '04',
    title: 'Acceptance & Enrollment',
    description:
      'Receive your admission letter and complete enrollment requirements to officially begin your journey at Trinity High School.',
  },
];

export const DOCUMENT_CHECKLIST: DocumentRequirement[] = [
  {
    id: 'results-slip',
    label: 'PLE or UCE results slip / academic transcript',
    note: 'Required for S.1, S.5, and transfer placement.',
    required: true,
  },
  {
    id: 'prev-report',
    label: 'Most recent school report card',
    note: 'Confirms term progress and conduct.',
    required: true,
  },
  {
    id: 'birth-cert',
    label: 'Copy of birth certificate',
    note: 'Used for official UNEB registration records.',
    required: true,
  },
  {
    id: 'passport-photos',
    label: 'Two recent passport-size photographs',
    note: 'For the student identity file and admission dossier.',
    required: true,
  },
  {
    id: 'recommendation',
    label: 'Recommendation letter from previous school',
    note: 'Especially helpful for continuing transfer learners.',
    required: false,
  },
  {
    id: 'guardian-id',
    label: 'Parent or guardian National ID copy',
    note: 'Helps verify emergency contact details.',
    required: false,
  },
];

export const ALUMNI_STORIES: AlumniStory[] = [
  {
    id: 'kyomuhendo-ronald',
    name: 'Kyomuhendo Ronald',
    path: 'Graduate Nurse',
    institution: 'Mountains of the Moon University',
    story:
      'Ronald excelled in the sciences during his years at Trinity High School and went on to graduate as a Nurse at Mountains of the Moon University. He credits the school’s supportive environment for helping him achieve his healthcare career.',
    image: '/src/assets/images/alumni_ronald_studio.jpg',
    objectPosition: 'center 15%',
  },
  {
    id: 'sibomana-benjamin',
    name: 'Sibomana Benjamin',
    path: 'BSc in Public Health',
    institution: 'Community Health Leader',
    story:
      'Benjamin (pictured center) is pursuing a Bachelor of Science in Public Health and actively leads community health projects. Trinity’s emphasis on holistic, values-based education helped shape his dedication to public service.',
    image: '/src/assets/images/alumni_benjamin.jpg',
    objectPosition: 'center 25%',
  },
  {
    id: 'bwango-stephen',
    name: 'Bwango Stephen',
    path: 'B.Eng Chemical Engineering',
    institution: 'Kyambogo University',
    story:
      'Stephen is pursuing a Bachelor’s degree in Chemical Engineering at Kyambogo University. Hands-on science preparation and a culture of academic excellence at Trinity High School paved the way for his engineering studies.',
    image: '/src/assets/images/science_lab_clean.jpg',
    objectPosition: 'center 30%',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'campus-assembly',
    title: 'Morning School Assembly',
    caption: 'Students and faculty gathering outside the main classroom block before the start of lessons.',
    category: 'campus',
    image: '/src/assets/images/contact_campus.jpg',
  },
  {
    id: 'student-prefects',
    title: 'Student Leaders & Choir',
    caption: 'Student representatives dressed in formal navy waistcoats during a school celebration.',
    category: 'leadership',
    image: '/src/assets/images/achievements_banner.png',
  },
  {
    id: 'exam-session',
    title: 'Examination Hall Session',
    caption: 'Focused learners sitting assessments in preparation for national UNEB examinations.',
    category: 'academics',
    image: '/src/assets/images/academics_olevel.jpg',
  },
  {
    id: 'science-lab',
    title: 'Chemistry Practical Session',
    caption: 'Guided laboratory practical work building hands-on scientific inquiry for senior students.',
    category: 'academics',
    image: '/src/assets/images/science_lab_clean.jpg',
  },
  {
    id: 'merit-prefect',
    title: 'Certificate of Merit Award',
    caption: 'Kabahumuza Epiphania proudly holding her Certificate of Merit as Asst. Information Prefect.',
    category: 'awards',
    image: '/src/assets/images/gallery_3.jpg',
    objectPosition: 'center 20%',
  },
  {
    id: 'hoodie-awards',
    title: 'Merit Award Recipients',
    caption: 'Prefects and outstanding learners wearing Trinity High School maroon hoodies after receiving merit certificates.',
    category: 'awards',
    image: '/src/assets/images/gallery_2.jpg',
  },
  {
    id: 'football-team',
    title: 'School Football Team',
    caption: 'Athletes representing Trinity High School, Nyakisi in district inter-school fixtures.',
    category: 'sports',
    image: '/src/assets/images/gallery_8.jpg',
  },
  {
    id: 's6-biology-pioneers-2025',
    title: 'S.6 Biology Class Pioneers (2025)',
    caption: 'The pioneering Senior Six Biology class of 2025 gathered in the school study and resource room.',
    category: 'academics',
    image: '/src/assets/images/gallery_9.jpg',
  },
  {
    id: 'community-elders',
    title: 'Community Leadership & Parents',
    caption: 'Elders, parents, and school partners standing united during an annual campus gathering.',
    category: 'leadership',
    image: '/src/assets/images/community_clean.jpg',
  },
  {
    id: 'campus-hills',
    title: 'Parade Grounds & Hills',
    caption: 'Learners assembled across the green campus grounds overlooking the hills of Nyakisi.',
    category: 'campus',
    image: '/src/assets/images/campus_hero.jpg',
  },
  {
    id: 'fellowship-event',
    title: 'Spiritual Fellowship & Worship',
    caption: 'Student worship, speeches, and Christ-centered fellowship inside the main hall.',
    category: 'leadership',
    image: '/src/assets/images/gallery_5.jpg',
  },
  {
    id: 'lifeline-exterior',
    title: 'Life Line Medical Centre',
    caption: 'Our partner medical center offering reliable healthcare to students and the Nyakisi community.',
    category: 'health',
    image: '/src/assets/images/lifeline_health.jpg',
  },
  {
    id: 'lifeline-lounge',
    title: 'Medical Centre Waiting Lounge',
    caption: 'Clean, modern reception and waiting area inside Life Line Medical Centre.',
    category: 'health',
    image: '/src/assets/images/lifeline_partner.jpg',
  },
  {
    id: 'leadership-address',
    title: 'Headship Address to Students',
    caption: 'Staff addressing student leaders and learners during the morning assembly briefing.',
    category: 'leadership',
    image: '/src/assets/images/student_leaders.jpg',
  },
  {
    id: 'certificate-lineup',
    title: 'Annual Recognition Day',
    caption: 'Celebrating learners honored for academic diligence and exemplary school service.',
    category: 'awards',
    image: '/src/assets/images/community_pillar.jpg',
  },
];

export const UPCOMING_EVENTS: TermEvent[] = [
  {
    id: 'term-admissions',
    period: 'Ongoing',
    title: 'S.1 – S.6 Admissions & Placement Interviews',
    category: 'Admissions',
    description: 'Walk-in inquiries and scheduled readiness assessments held weekdays from 8:00 AM to 5:00 PM at the administration office.',
  },
  {
    id: 'prefect-elections',
    period: 'Annual Cycle',
    title: 'Free & Fair Student Leadership Elections',
    category: 'Student Life',
    description: 'Democratic campus-wide voting empowering students to elect prefects and school representatives for the academic year.',
  },
  {
    id: 'uneb-mocks',
    period: 'Termly',
    title: 'O’Level & A’Level Practical & Mock Examinations',
    category: 'Academics',
    description: 'Structured mock tests and hands-on science practicals preparing candidate classes for national UNEB examinations.',
  },
  {
    id: 'awards-day',
    period: 'End of Term',
    title: 'Merit Certificates & Community Fellowship Day',
    category: 'Community',
    description: 'Bringing together parents, guardians, local elders, and students to celebrate academic growth and character.',
  },
];
