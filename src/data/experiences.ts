export type EmploymentType = 'Full-time' | 'Contract' | 'Intern' | 'TBD';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface LocalizedList {
  en: string[];
  id: string[];
}

export interface Experience {
  slug: string;
  company: string;
  logo?: string;
  url?: string;
  type: EmploymentType;
  location: string;
  role: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedList;
  technologies: string[];
}

const logoBase = '/hansfolio/assets/icons/companies';
const linkedinBase = 'https://www.linkedin.com/company';

export const experiencesData: Experience[] = [
  {
    slug: 'mcn',
    company: 'PT Mitra Cerdas Nusantara',
    logo: `${logoBase}/mcn.webp`,
    url: `${linkedinBase}/pt-m-c-n/`,
    type: 'Full-time',
    location: 'Jakarta / Remote',
    role: { en: 'Senior Mobile Developer', id: 'Senior Mobile Developer' },
    period: { en: 'Nov 2026 - Present', id: 'Nov 2026 - Sekarang' },
    summary: {
      en: 'Leading cross-platform mobile development for Android and iOS, owning the full delivery cycle from architecture decisions to production releases on the Play Store and App Store.',
      id: 'Memimpin pengembangan aplikasi mobile lintas platform untuk Android dan iOS, mengelola siklus pengiriman penuh mulai dari keputusan arsitektur hingga rilis produksi di Play Store dan App Store.',
    },
    highlights: {
      en: [
        'Architecting and building Flutter applications with scalable, maintainable clean architecture patterns.',
        'Owning end-to-end deployment pipelines for both Google Play Store and Apple App Store.',
        'Leading sprint planning and technical discussions, bridging product requirements and engineering execution.',
        'Defining coding standards and conducting code reviews to maintain codebase quality across the team.',
        'Integrating complex REST APIs and third-party SDKs including payment gateways and push notification services.',
        'Mentoring junior developers and driving adoption of best practices in state management and testing.',
      ],
      id: [
        'Merancang dan membangun aplikasi Flutter dengan pola clean architecture yang scalable dan maintainable.',
        'Mengelola pipeline deployment end-to-end untuk Google Play Store dan Apple App Store.',
        'Memimpin sprint planning dan diskusi teknis, menjembatani kebutuhan produk dan eksekusi engineering.',
        'Mendefinisikan standar koding dan melakukan code review untuk menjaga kualitas codebase di seluruh tim.',
        'Mengintegrasikan REST API kompleks dan SDK pihak ketiga termasuk payment gateway dan layanan push notification.',
        'Membimbing developer junior dan mendorong adopsi best practice dalam state management dan testing.',
      ],
    },
    technologies: ['Flutter', 'Dart', 'Android Studio', 'VS Code', 'Firebase', 'REST API', 'Git', 'ClickUp', 'Figma'],
  },
  {
    slug: 'kabayan',
    company: 'Kabayan Consulting',
    logo: `${logoBase}/kabayan.webp`,
    url: `${linkedinBase}/kabayan-consulting/`,
    type: 'Full-time',
    location: 'Bandung',
    role: { en: 'Mobile Developer', id: 'Mobile Developer' },
    period: { en: 'Aug 2026 - Nov 2026', id: 'Agu 2026 - Nov 2026' },
    summary: {
      en: 'Developed and shipped cross-platform mobile applications for Android and iOS clients, taking ownership of feature delivery and app store releases.',
      id: 'Mengembangkan dan merilis aplikasi mobile lintas platform untuk klien Android dan iOS, mengambil tanggung jawab penuh atas pengiriman fitur dan rilis ke app store.',
    },
    highlights: {
      en: [
        'Built production-ready Flutter applications from requirements through to Play Store and App Store releases.',
        'Collaborated with clients to translate business requirements into well-structured mobile features.',
        'Integrated REST APIs and third-party services to support core application functionality.',
        'Maintained code quality through consistent use of clean architecture and state management patterns.',
        'Performed debugging, performance profiling, and UI polish to ensure a high-quality user experience.',
      ],
      id: [
        'Membangun aplikasi Flutter siap produksi dari kebutuhan hingga rilis di Play Store dan App Store.',
        'Berkolaborasi dengan klien untuk menerjemahkan kebutuhan bisnis menjadi fitur mobile yang terstruktur.',
        'Mengintegrasikan REST API dan layanan pihak ketiga untuk mendukung fungsionalitas inti aplikasi.',
        'Menjaga kualitas kode melalui penggunaan clean architecture dan pola state management secara konsisten.',
        'Melakukan debugging, profiling performa, dan polesan UI untuk memastikan pengalaman pengguna berkualitas tinggi.',
      ],
    },
    technologies: ['Flutter', 'Dart', 'Android Studio', 'VS Code', 'REST API', 'Git', 'Figma'],
  },
  {
    slug: 'aestech',
    company: 'PT. Aesthetic Teknologi Indonesia',
    logo: `${logoBase}/aestech.webp`,
    url: `${linkedinBase}/aestech-official/`,
    type: 'Full-time',
    location: 'Bandung',
    role: { en: 'Mobile Developer', id: 'Mobile Developer' },
    period: { en: 'Aug 2023 - Jul 2026', id: 'Agu 2023 - Jul 2026' },
    summary: {
      en: 'Grew from mid-level contributor to a core mobile engineer over 3 years, delivering customer-facing Flutter apps with real-time features, digital membership, and seamless app store distribution.',
      id: 'Berkembang dari kontributor mid-level menjadi engineer mobile inti selama 3 tahun, menghadirkan aplikasi Flutter customer-facing dengan fitur real-time, kartu member digital, dan distribusi app store yang lancar.',
    },
    highlights: {
      en: [
        'Developed and maintained Flutter-based customer service and membership platform apps for Android and iOS.',
        'Built key features including product ordering, service booking, digital queue numbers, and real-time location tracking.',
        'Implemented real-time push notifications and digital membership card features using Firebase.',
        'Managed full app store deployment lifecycle, including versioning, build signing, and release management.',
        'Drove performance optimizations that improved app startup time and reduced crash rates across releases.',
        'Took increasing ownership of architecture decisions and feature planning as experience grew.',
        'Collaborated with designers, backend engineers, and stakeholders to ship features on schedule.',
      ],
      id: [
        'Mengembangkan dan memelihara aplikasi platform customer service dan membership berbasis Flutter untuk Android dan iOS.',
        'Membangun fitur utama termasuk pemesanan produk, booking layanan, nomor antrian digital, dan pelacakan lokasi real-time.',
        'Mengimplementasikan push notification real-time dan fitur kartu member digital menggunakan Firebase.',
        'Mengelola siklus deployment app store secara penuh, termasuk versioning, build signing, dan manajemen rilis.',
        'Mendorong optimasi performa yang meningkatkan waktu startup aplikasi dan mengurangi crash rate di setiap rilis.',
        'Mengambil tanggung jawab yang semakin besar dalam keputusan arsitektur dan perencanaan fitur seiring bertambahnya pengalaman.',
        'Berkolaborasi dengan desainer, engineer backend, dan stakeholder untuk merilis fitur tepat waktu.',
      ],
    },
    technologies: ['Flutter', 'Dart', 'Firebase', 'Android Studio', 'VS Code', 'REST API', 'Git', 'ClickUp', 'Figma'],
  },
  {
    slug: 'konsulin',
    company: 'PT. Ruang Konsul Indonesia',
    logo: `${logoBase}/konsulin.webp`,
    url: `${linkedinBase}/pt-ruang-konsul-indonesia/`,
    type: 'Full-time',
    location: 'Bandung',
    role: { en: 'Mobile Developer', id: 'Mobile Developer' },
    period: { en: 'Jan 2023 - Aug 2023', id: 'Jan 2023 - Agu 2023' },
    summary: {
      en: 'Joined as a junior mobile developer building Flutter apps that supported the company\'s core consulting operations, sharpening API integration and cross-platform delivery skills.',
      id: 'Bergabung sebagai mobile developer junior membangun aplikasi Flutter yang mendukung operasional konsultasi inti perusahaan, mengasah kemampuan integrasi API dan pengiriman lintas platform.',
    },
    highlights: {
      en: [
        'Developed Flutter-based mobile applications for Android and iOS to support business operations.',
        'Integrated REST APIs and backend services to power core application features.',
        'Contributed to the full feature lifecycle including implementation, testing, and bug fixing.',
        'Collaborated with backend developers to align API contracts and data models.',
        'Published app updates to the Google Play Store and Apple App Store.',
        'Built a solid foundation in Flutter architecture patterns and mobile development workflows.',
      ],
      id: [
        'Mengembangkan aplikasi mobile berbasis Flutter untuk Android dan iOS guna mendukung operasional bisnis.',
        'Mengintegrasikan REST API dan layanan backend untuk mendukung fitur inti aplikasi.',
        'Berkontribusi pada siklus fitur lengkap termasuk implementasi, pengujian, dan perbaikan bug.',
        'Berkolaborasi dengan developer backend untuk menyelaraskan kontrak API dan model data.',
        'Mempublikasikan pembaruan aplikasi ke Google Play Store dan Apple App Store.',
        'Membangun fondasi yang kuat dalam pola arsitektur Flutter dan workflow pengembangan mobile.',
      ],
    },
    technologies: ['Flutter', 'Dart', 'Android Studio', 'VS Code', 'REST API', 'Git', 'ClickUp'],
  },
  {
    slug: 'bigio',
    company: 'PT. Bejana Investidata Globalindo',
    logo: `${logoBase}/bigio.webp`,
    url: `${linkedinBase}/bejanainovasi/`,
    type: 'Intern',
    location: 'Bandung',
    role: { en: 'Full-stack Developer Intern', id: 'Full-stack Developer Intern' },
    period: { en: 'Aug 2022 - Dec 2022', id: 'Agu 2022 - Des 2022' },
    summary: {
      en: 'Started my professional journey as a full-stack intern, taking over and extending an existing web application using React and Laravel — the foundation that shaped my software development discipline.',
      id: 'Memulai perjalanan profesional sebagai intern full-stack, melanjutkan dan mengembangkan aplikasi web yang sudah ada menggunakan React dan Laravel — fondasi yang membentuk disiplin pengembangan perangkat lunak saya.',
    },
    highlights: {
      en: [
        'Continued development of an existing full-stack web application built with React (frontend) and Laravel (backend).',
        'Implemented new features and bug fixes across both frontend and backend layers.',
        'Learned and applied RESTful API design principles within a real production codebase.',
        'Collaborated with the development team through daily standups and code review sessions.',
        'Gained hands-on experience with Git version control, database management, and deployment workflows.',
        'Developed strong debugging and problem-solving habits that carried through subsequent roles.',
      ],
      id: [
        'Melanjutkan pengembangan aplikasi web full-stack yang sudah ada menggunakan React (frontend) dan Laravel (backend).',
        'Mengimplementasikan fitur baru dan perbaikan bug di lapisan frontend dan backend.',
        'Mempelajari dan menerapkan prinsip desain RESTful API dalam codebase produksi nyata.',
        'Berkolaborasi dengan tim development melalui daily standup dan sesi code review.',
        'Memperoleh pengalaman langsung dengan version control Git, manajemen database, dan workflow deployment.',
        'Mengembangkan kebiasaan debugging dan pemecahan masalah yang kuat yang terbawa ke peran berikutnya.',
      ],
    },
    technologies: ['React', 'Laravel', 'PHP', 'JavaScript', 'MySQL', 'VS Code', 'Git', 'ClickUp'],
  },
];

export const getLocalizedText = (field: LocalizedText, locale: string): string => {
  return locale === 'id' ? field.id || field.en : field.en;
};

export const getLocalizedList = (field: LocalizedList, locale: string): string[] => {
  const list = locale === 'id' ? field.id : field.en;
  return (list.length ? list : field.en).filter((item) => item && item !== 'TBD');
};

export const getCompanyInitials = (company: string): string =>
  company
    .replace(/^PT\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
