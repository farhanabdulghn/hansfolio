export type ResumeLocale = 'en' | 'id';

export interface LocalizedResumeText {
  en: string;
  id: string;
}

export interface ResumeExperienceContent {
  summary?: LocalizedResumeText;
  bullets: LocalizedResumeText[];
}

export interface ResumeEducationExtra {
  title: LocalizedResumeText;
  period: LocalizedResumeText;
  role: LocalizedResumeText;
  bullets: LocalizedResumeText[];
}

export const resumeMeta = {
  jobTitle: {
    en: 'Mobile Developer | Flutter Developer',
    id: 'Mobile Developer | Flutter Developer',
  } satisfies LocalizedResumeText,
  location: {
    en: 'Bandung, Indonesia',
    id: 'Bandung, Indonesia',
  } satisfies LocalizedResumeText,
  siteUrl: 'https://farhanabdulghn.github.io/hansfolio',
};

export const resumeSectionLabels = {
  about: { en: 'About', id: 'Tentang' },
  experience: { en: 'Experience', id: 'Pengalaman' },
  projects: { en: 'Selected Projects', id: 'Proyek Pilihan' },
  education: { en: 'Education', id: 'Pendidikan' },
  skills: { en: 'Skills', id: 'Keahlian' },
  certifications: { en: 'Licenses & Certifications', id: 'Sertifikat & Lisensi' },
  technicalSkills: { en: 'Technical Skills', id: 'Technical Skills' },
  softSkills: { en: 'Soft Skills', id: 'Soft Skills' },
  publishedOnGooglePlay: {
    en: 'Published on Google Play Store.',
    id: 'Tayang di Google Play Store.',
  },
} satisfies Record<string, LocalizedResumeText>;

export const resumeAbout: LocalizedResumeText = {
  en: 'I am a professional in the field of information technology with experience in software development. Since starting my career in the IT world, I have been involved in various projects that help companies and clients improve operational efficiency through technology-driven solutions. I am passionate about continuous learning and personal development, and I aim to contribute my best to every project I work on. With over 4+ years of experience, I possess skills in project management, software development, and implementing innovative technology solutions.',
  id: 'Saya adalah profesional di bidang teknologi informasi dengan pengalaman di bidang pengembangan perangkat lunak. Sejak memulai karier di dunia IT, saya terlibat dalam berbagai proyek yang membantu perusahaan dan klien meningkatkan efisiensi operasional melalui solusi berbasis teknologi. Saya memiliki semangat untuk terus belajar dan berkembang, serta berusaha memberikan yang terbaik dalam setiap proyek yang dikerjakan. Dengan pengalaman lebih dari 4+ tahun, saya memiliki keahlian dalam manajemen proyek, pengembangan perangkat lunak, dan implementasi solusi teknologi yang inovatif.',
};

// Fallback bullets per experience slug — dipakai hanya jika
// experiencesData[slug].highlights masih 'TBD' / kosong.
export const resumeExperienceContent: Record<string, ResumeExperienceContent> = {
  mcn: {
    bullets: [
      {
        en: 'Architecting and building Flutter applications with scalable, maintainable clean architecture patterns.',
        id: 'Merancang dan membangun aplikasi Flutter dengan pola clean architecture yang scalable dan maintainable.',
      },
      {
        en: 'Owning end-to-end deployment pipelines for both Google Play Store and Apple App Store.',
        id: 'Mengelola pipeline deployment end-to-end untuk Google Play Store dan Apple App Store.',
      },
      {
        en: 'Leading sprint planning and technical discussions, bridging product requirements and engineering execution.',
        id: 'Memimpin sprint planning dan diskusi teknis, menjembatani kebutuhan produk dan eksekusi engineering.',
      },
      {
        en: 'Defining coding standards and conducting code reviews to maintain codebase quality across the team.',
        id: 'Mendefinisikan standar koding dan melakukan code review untuk menjaga kualitas codebase di seluruh tim.',
      },
      {
        en: 'Integrating complex REST APIs and third-party SDKs including payment gateways and push notification services.',
        id: 'Mengintegrasikan REST API kompleks dan SDK pihak ketiga termasuk payment gateway dan layanan push notification.',
      },
      {
        en: 'Mentoring junior developers and driving adoption of best practices in state management and testing.',
        id: 'Membimbing developer junior dan mendorong adopsi best practice dalam state management dan testing.',
      },
    ],
  },
  kabayan: {
    bullets: [
      {
        en: 'Developing and maintaining high-quality mobile applications using Flutter, delivering clean and scalable code for cross-platform (Android & iOS) products.',
        id: 'Mengembangkan dan memelihara aplikasi mobile berkualitas tinggi menggunakan Flutter, dengan kode yang bersih dan scalable untuk produk lintas platform (Android & iOS).',
      },
      {
        en: 'Translating business requirements and UI/UX designs into responsive, performant mobile features.',
        id: 'Menerjemahkan kebutuhan bisnis dan desain UI/UX menjadi fitur mobile yang responsif dan performant.',
      },
      {
        en: 'Integrating applications with REST APIs, third-party services, and backend systems to support core business functionality.',
        id: 'Mengintegrasikan aplikasi dengan REST API, layanan pihak ketiga, dan sistem backend untuk mendukung fungsionalitas bisnis inti.',
      },
      {
        en: 'Applying modern state management and clean architecture practices to keep the codebase maintainable and testable.',
        id: 'Menerapkan praktik state management modern dan clean architecture agar codebase tetap maintainable dan testable.',
      },
      {
        en: 'Collaborating closely with cross-functional teams, including designers, backend engineers, and stakeholders, to deliver reliable, production-ready applications on schedule.',
        id: 'Berkolaborasi erat dengan tim lintas fungsi, termasuk desainer, engineer backend, dan stakeholder, untuk menghadirkan aplikasi yang andal dan siap produksi tepat waktu.',
      },
      {
        en: 'Participating in code reviews, debugging, and performance optimization to ensure a smooth, high-quality user experience.',
        id: 'Berpartisipasi dalam code review, debugging, dan optimasi performa untuk memastikan pengalaman pengguna yang lancar dan berkualitas.',
      },
    ],
  },
  aestech: {
    bullets: [
      {
        en: 'Developing and maintaining Flutter-based mobile applications, including customer service and membership platforms.',
        id: 'Mengembangkan dan memelihara aplikasi mobile berbasis Flutter, termasuk platform customer service dan membership.',
      },
      {
        en: 'Building customer-facing features such as product ordering, service booking, digital queue numbers, and location tracking.',
        id: 'Membangun fitur customer-facing seperti pemesanan produk, booking layanan, nomor antrian digital, dan pelacakan lokasi.',
      },
      {
        en: 'Implementing real-time notifications and digital membership card functionality within an integrated platform.',
        id: 'Mengimplementasikan notifikasi real-time dan kartu member digital dalam platform terintegrasi.',
      },
      {
        en: 'Maintaining and updating the application, including integration with Firebase for backend services.',
        id: 'Memelihara dan memperbarui aplikasi, termasuk integrasi dengan Firebase untuk layanan backend.',
      },
      {
        en: 'Managing application deployment and updates to the Google Play Store and Apple App Store.',
        id: 'Mengelola deployment dan pembaruan aplikasi ke Google Play Store dan Apple App Store.',
      },
      {
        en: 'Testing applications to ensure quality, stability, and a smooth user experience before release.',
        id: 'Menguji aplikasi untuk memastikan kualitas, stabilitas, dan pengalaman pengguna yang lancar sebelum rilis.',
      },
      {
        en: 'Assisting in designing application architecture and planning new features together with the team.',
        id: 'Membantu perancangan arsitektur aplikasi dan perencanaan fitur baru bersama tim.',
      },
      {
        en: 'Collaborating with cross-functional teams to deliver production-ready mobile applications.',
        id: 'Berkolaborasi dengan tim lintas fungsi untuk menghadirkan aplikasi mobile yang siap produksi.',
      },
    ],
  },
  konsulin: {
    bullets: [
      {
        en: 'Developed Flutter-based mobile applications supporting business operations.',
        id: 'Mengembangkan aplikasi mobile berbasis Flutter untuk mendukung operasional bisnis.',
      },
      {
        en: 'Integrated mobile applications with REST APIs and backend services.',
        id: 'Mengintegrasikan aplikasi mobile dengan REST API dan layanan backend.',
      },
      {
        en: 'Contributed to feature development, testing, and bug fixing across the app lifecycle.',
        id: 'Berkontribusi pada pengembangan fitur, pengujian, dan perbaikan bug di seluruh siklus aplikasi.',
      },
    ],
  },
  bigio: {
    bullets: [
      {
        en: 'Assisted in developing and maintaining both frontend and backend components of internal applications.',
        id: 'Membantu pengembangan dan pemeliharaan komponen frontend dan backend aplikasi internal.',
      },
      {
        en: 'Worked with the development team on feature implementation, testing, and debugging.',
        id: 'Bekerja sama dengan tim development dalam implementasi fitur, pengujian, dan debugging.',
      },
      {
        en: 'Gained hands-on experience with full-stack development workflows and version control (Git).',
        id: 'Memperoleh pengalaman langsung dengan workflow full-stack development dan version control (Git).',
      },
    ],
  },
};

export const resumeSoftSkills: LocalizedResumeText[] = [
  { en: 'Project Management', id: 'Manajemen Proyek' },
  { en: 'Problem Solving', id: 'Pemecahan Masalah' },
  { en: 'Collaboration', id: 'Kolaborasi' },
  { en: 'Continuous Learning', id: 'Pembelajaran Berkelanjutan' },
  { en: 'Attention to Detail', id: 'Perhatian terhadap Detail' },
];

export const resumeEducationExtras: ResumeEducationExtra[] = [
  {
    title: {
      en: 'Final Year Project: Amelia Foodcourt',
      id: 'Proyek Akhir: Amelia Foodcourt',
    },
    period: { en: 'Mar 2022 – Sep 2022', id: 'Mar 2022 – Sep 2022' },
    role: { en: 'Android Developer (Kotlin)', id: 'Android Developer (Kotlin)' },
    bullets: [
      {
        en: 'Developed Amelia Foodcourt, an online food ordering application, as a final-year project.',
        id: 'Mengembangkan Amelia Foodcourt, aplikasi pemesanan makanan online, sebagai proyek akhir.',
      },
      {
        en: 'Built the Android application using Kotlin, applying Android components and object-oriented programming (OOP) principles.',
        id: 'Membangun aplikasi Android menggunakan Kotlin dengan menerapkan komponen Android dan prinsip object-oriented programming (OOP).',
      },
      {
        en: 'Integrated the application with Firebase as the backend for data storage, authentication, and real-time order management.',
        id: 'Mengintegrasikan aplikasi dengan Firebase sebagai backend untuk penyimpanan data, autentikasi, dan manajemen pesanan real-time.',
      },
      {
        en: 'Implemented API integration to connect application features with backend services.',
        id: 'Mengimplementasikan integrasi API untuk menghubungkan fitur aplikasi dengan layanan backend.',
      },
      {
        en: 'Presented and completed the project in September 2022.',
        id: 'Mempresentasikan dan menyelesaikan proyek pada September 2022.',
      },
    ],
  },
];
