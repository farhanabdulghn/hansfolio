export type SupportedLocale = 'en' | 'id';

export interface ProjectLocalizedContent {
  description: string;
  role: string;
  overview: string;
  highlights: string[];
}

export type ProjectContentMap = Record<string, { en: ProjectLocalizedContent; id: ProjectLocalizedContent }>;

export const projectContent: ProjectContentMap = {
  quranAlBarkah: {
    en: {
      description:
        'A complete digital Quran companion with translations, recitations, prayer times, and Qibla direction—built to make daily worship simple and published on Google Play.',
      role: 'Flutter Developer',
      overview:
        'Quran Al Barkah is a digital Quran companion built with Flutter to support daily worship in one clean, reliable mobile experience. It brings together Quran reading with translations, audio recitations, prayer schedules, and Qibla direction, and is published on the Google Play Store.',
      highlights: [
        'Complete digital Quran reading experience with translations and murotal recitations',
        'Integrated daily prayer schedule and Qibla direction finder',
        'Clean, accessible mobile UI published on Google Play Store',
      ],
    },
    id: {
      description:
        'Teman digital Al-Qur’an lengkap dengan terjemahan, murotal, jadwal sholat, dan arah kiblat—dirancang agar ibadah harian terasa lebih mudah, dan telah tayang di Google Play Store.',
      role: 'Flutter Developer',
      overview:
        'Quran Al Barkah adalah teman digital Al-Qur’an berbasis Flutter untuk mendukung ibadah harian dalam satu aplikasi yang bersih dan andal. Menghadirkan bacaan Al-Qur’an lengkap dengan terjemahan, murotal, jadwal sholat, serta arah kiblat, dan telah tayang di Google Play Store.',
      highlights: [
        'Pengalaman baca Al-Qur’an lengkap dengan terjemahan dan audio murotal',
        'Jadwal sholat harian terintegrasi dan penunjuk arah kiblat',
        'Antarmuka mobile yang bersih dan telah dipublikasikan di Google Play Store',
      ],
    },
  },
  aeslineDisplay: {
    en: {
      description:
        'A real-time queue management app for Android/Google TV with multiple queue types, automatic audio announcements, and YouTube or local-media playback, published on Google Play.',
      role: 'Mobile Developer',
      overview:
        'AESLINE DISPLAY is a real-time queue management application tailored for Android TV and Google TV screens. It displays multiple queue types simultaneously, triggers automatic audio announcements, and supports background playback via YouTube or local media.',
      highlights: [
        'Real-time multi-type queue display optimized for large TV screens',
        'Automatic audio callouts for incoming queue numbers',
        'Integrated YouTube and local media playback, published on Google Play',
      ],
    },
    id: {
      description:
        'Aplikasi manajemen antrian real-time untuk Android/Google TV dengan berbagai jenis antrian, pemanggilan audio otomatis, serta pemutaran konten YouTube atau media lokal, dan telah tayang di Google Play Store.',
      role: 'Mobile Developer',
      overview:
        'AESLINE DISPLAY adalah aplikasi manajemen antrian real-time yang dirancang khusus untuk layar Android TV dan Google TV. Mendukung berbagai jenis antrian sekaligus, pemanggilan audio otomatis, serta pemutaran konten YouTube maupun media lokal.',
      highlights: [
        'Tampilan antrian multi-kategori real-time khusus layar TV',
        'Pemanggilan nomor antrian otomatis berbasis audio',
        'Dukungan pemutaran YouTube dan media lokal, tayang di Google Play',
      ],
    },
  },
  qrGuestBook: {
    en: {
      description:
        'A QR-powered digital guestbook for fast check-in via QR scan or manual entry, complete with printable guest records for documentation.',
      role: 'Mobile Developer',
      overview:
        'QR Guest Book streamlines event check-ins by replacing paper logs with fast QR code scanning and manual guest entry. Built for reliability on Android devices, it also generates printable guest records for documentation.',
      highlights: [
        'Fast guest check-in via QR code scanning or manual entry',
        'Structured guest list management during live events',
        'Printable guest record exports for post-event documentation',
      ],
    },
    id: {
      description:
        'Buku tamu digital berbasis QR untuk check-in cepat melalui scan QR atau input manual, lengkap dengan fitur cetak data tamu untuk dokumentasi.',
      role: 'Mobile Developer',
      overview:
        'QR Guest Book menyederhanakan proses check-in acara dengan menggantikan buku tamu manual menjadi pemindaian kode QR yang cepat dan input manual. Dibangun agar andal di perangkat Android dan dilengkapi fitur cetak data tamu untuk dokumentasi.',
      highlights: [
        'Check-in tamu cepat melalui scan QR atau input manual',
        'Pengelolaan daftar tamu yang rapi selama acara berlangsung',
        'Ekspor data tamu siap cetak untuk dokumentasi pasca-acara',
      ],
    },
  },
  beningsApp: {
    en: {
      description:
        'An integrated business app for managing Purchase Orders, Sales Orders, Delivery Orders, and shipment tracking in one streamlined workflow.',
      role: 'Mobile Developer',
      overview:
        'Benings App unifies core operational workflows into a single cross-platform mobile tool for Android and iOS. Teams can manage Purchase Orders, Sales Orders, Delivery Orders, and track shipment progress without switching systems.',
      highlights: [
        'End-to-end management for Purchase, Sales, and Delivery Orders',
        'Integrated shipment tracking inside one mobile workflow',
        'Cross-platform Flutter delivery for Android and iOS',
      ],
    },
    id: {
      description:
        'Aplikasi bisnis terintegrasi untuk mengelola Purchase Order, Sales Order, Delivery Order, dan pelacakan pengiriman dalam satu alur kerja yang lebih ringkas.',
      role: 'Mobile Developer',
      overview:
        'Benings App menyatukan alur operasional bisnis inti ke dalam satu aplikasi lintas platform untuk Android dan iOS. Tim dapat mengelola Purchase Order, Sales Order, Delivery Order, dan melacak pengiriman tanpa berpindah sistem.',
      highlights: [
        'Pengelolaan menyeluruh untuk Purchase, Sales, dan Delivery Order',
        'Pelacakan pengiriman terintegrasi dalam satu alur kerja mobile',
        'Pengembangan lintas platform Flutter untuk Android dan iOS',
      ],
    },
  },
  solusiUmkm: {
    en: {
      description:
        'A digital platform for UMKM Bogor — browse a business catalogue, join training programs, watch educational videos, manage business information, products, and documents, all in one Flutter app.',
      role: 'Mobile Developer',
      overview:
        'Solusi UMKM is a Flutter-based mobile application designed to empower small and medium businesses (UMKM) in Bogor City. The app gives business owners a single platform to register and manage their UMKM, list products, track training progress, and upload required documents. For the public, it surfaces a searchable business catalogue, upcoming training events, educational videos, virtual classes, and local news — connecting the UMKM ecosystem in one clean, cross-platform experience for Android and iOS.',
      highlights: [
        'Comprehensive UMKM management — business info, product listings, training enrolments, and document uploads in one place',
        'Public-facing catalogue and training discovery with real-time search and paginated loading',
        'Cross-platform Flutter delivery with Riverpod state management, Firebase push notifications, and REST API integration',
      ],
    },
    id: {
      description:
        'Platform digital untuk UMKM Bogor — jelajahi katalog usaha, ikuti pelatihan, tonton video edukasi, serta kelola data usaha, produk, dan dokumen dalam satu aplikasi Flutter.',
      role: 'Mobile Developer',
      overview:
        'Solusi UMKM adalah aplikasi mobile berbasis Flutter yang dirancang untuk memberdayakan usaha mikro, kecil, dan menengah (UMKM) di Kota Bogor. Pemilik usaha dapat mendaftarkan dan mengelola profil UMKM, daftar produk, mengikuti pelatihan, serta mengunggah dokumen yang diperlukan. Bagi masyarakat umum, aplikasi ini menyediakan katalog bisnis yang dapat dicari, jadwal pelatihan, video edukasi, kelas virtual, dan berita lokal — menghubungkan ekosistem UMKM dalam satu pengalaman lintas platform Android dan iOS.',
      highlights: [
        'Manajemen UMKM lengkap — informasi usaha, daftar produk, pendaftaran pelatihan, dan unggah dokumen dalam satu tempat',
        'Katalog usaha dan penemuan pelatihan untuk publik dengan pencarian real-time dan pemuatan terpaginasi',
        'Pengembangan lintas platform Flutter dengan Riverpod, notifikasi push Firebase, dan integrasi REST API',
      ],
    },
  },
  msrApp: {
    en: {
      description:
        'Color-coded Tajweed Quran, Adhan alarms, Qibla direction, and Dhikr — all in one app, available on Google Play and App Store.',
      role: 'Mobile Developer, Deploy Playstore',
      overview:
        'MSR App is a comprehensive Islamic companion app built with Flutter for Android and iOS. It brings together a color-coded Tajweed Quran for guided recitation, automatic Adhan alarms for all five daily prayers, an accurate Qibla compass, and a curated Dhikr collection — giving users everything they need for daily worship in one clean, reliable application.',
      highlights: [
        'Color-coded Tajweed Quran for guided and visually assisted recitation',
        'Automatic Adhan alarms for all five daily prayer times, including while the app is closed',
        'Accurate Qibla compass and curated Dhikr collection for daily worship',
      ],
    },
    id: {
      description:
        'Al-Qur\u2019an berwarna tajwid, adzan otomatis, kiblat, dan dzikir \u2014 semua dalam satu aplikasi, tersedia di Google Play dan App Store.',
      role: 'Mobile Developer, Deploy Playstore',
      overview:
        'MSR App adalah aplikasi islami lengkap berbasis Flutter untuk Android dan iOS. Menghadirkan Al-Qur\u2019an dengan pewarnaan tajwid, alarm adzan otomatis untuk lima waktu sholat, kompas kiblat akurat, serta koleksi dzikir harian \u2014 semua dalam satu aplikasi yang bersih dan andal untuk mendukung ibadah sehari-hari.',
      highlights: [
        'Al-Qur\u2019an berwarna tajwid untuk membantu tilawah yang benar secara visual',
        'Alarm adzan otomatis untuk lima waktu sholat, termasuk saat aplikasi ditutup',
        'Kompas kiblat akurat dan koleksi dzikir harian untuk ibadah sehari-hari',
      ],
    },
  },
  aestechCustomer: {
    en: {
      description:
        'A unified customer app for ordering products, booking services, taking digital queue numbers, finding nearby locations, downloading membership cards, and receiving real-time updates.',
      role: 'Mobile Developer',
      overview:
        'A unified customer-facing mobile app designed to connect users with products, services, and branch queues in one place. From booking appointments to downloading digital membership cards and receiving real-time notifications, it simplifies every customer touchpoint.',
      highlights: [
        'Product ordering, service booking, and digital queue tickets',
        'Nearby branch locator and downloadable membership cards',
        'Real-time status updates and push notifications',
      ],
    },
    id: {
      description:
        'Aplikasi pelanggan all-in-one untuk memesan produk, booking layanan, mengambil antrian digital, mencari lokasi terdekat, mengunduh kartu member, dan menerima notifikasi real-time.',
      role: 'Mobile Developer',
      overview:
        'Aplikasi pelanggan terpadu yang menghubungkan pengguna dengan produk, layanan, dan antrian cabang dalam satu tempat. Mulai dari booking layanan hingga mengunduh kartu member digital dan menerima notifikasi real-time.',
      highlights: [
        'Pemesanan produk, booking layanan, dan tiket antrian digital',
        'Pencari cabang terdekat dan unduh kartu member digital',
        'Pembaruan status dan notifikasi real-time',
      ],
    },
  },
};

export const getProjectContent = (
  slug: string,
  locale: string,
): ProjectLocalizedContent => {
  const entry = projectContent[slug];
  if (!entry) {
    return { description: '', role: '', overview: '', highlights: [] };
  }
  const lang: SupportedLocale = locale === 'id' ? 'id' : 'en';
  return entry[lang] ?? entry.en;
};
