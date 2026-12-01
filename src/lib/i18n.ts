import { writable, derived } from 'svelte/store';

export type Language = 'en' | 'id';

const getInitialLang = (): Language => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('portfolio_lang') as Language;
    if (saved === 'en' || saved === 'id') return saved;
  }
  return 'en';
};

const initialLang = getInitialLang();
if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLang;
}

export const currentLang = writable<Language>(initialLang);

export function setLanguage(lang: Language) {
  currentLang.set(lang);
  if (typeof window !== 'undefined') {
    localStorage.setItem('portfolio_lang', lang);
    document.documentElement.lang = lang;
  }
}

export const translations = {
  en: {
    // Accessibility & Navbar
    'nav.skip': 'Skip to content',
    'nav.projects': 'Projects',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'nav.resume': 'Resume',

    // Hero
    'hero.greeting': "Hi, I'm ",
    'hero.bio': 'I am a Back-End and IoT Developer with a strong foundation in Informatics Engineering. I specialize in bridging the gap between hardware and software, leveraging technologies like Rust, Spring Boot, Laravel, Svelte, and ESP32 to build deploy-ready platforms.',
    'hero.locationLabel': 'Location',
    'hero.locationValue': 'East Java, ID (Remote Ready)',
    'hero.degreeLabel': 'Degree',
    'hero.degreeValue': 'Informatics Eng. (D4, GPA 3.60)',
    'hero.specialtyLabel': 'Specialty',
    'hero.specialtyValue': 'Backend, Full-Stack & IoT',
    'hero.viewResume': 'View / Download Resume',
    'hero.exploreProjects': 'Explore Projects',
    'hero.terminalTitle': 'Backend & IoT Developer',

    // Projects
    'projects.title': 'Selected Work',
    'projects.desc': 'Explore my featured backend platforms, open-source tools, and hardware-integrated IoT case studies.',
    'projects.viewDetails': 'Details',
    'projects.viewCode': 'Code',
    'projects.loading': 'Loading Projects...',
    'projects.noProjects': 'No projects found for category',
    'projects.schematicBadge': 'CLI // HEADLESS',
    'projects.schematicTitle': 'Headless Architecture',
    'projects.schematicDesc': 'Systems daemon / CLI project with no graphical display interface.',
    'projects.cat.all': 'All',
    'projects.cat.fullstack': 'Full Stack',
    'projects.cat.iot': 'IoT & Embedded',
    'projects.cat.android': 'Android & Mobile',
    'projects.cat.opensource': 'Open Source',

    // Project Modal
    'modal.overview': 'Overview',
    'modal.keyFeatures': 'Key Features',
    'modal.techStack': 'Tech Stack',
    'modal.publicRepo': 'Public Repo',
    'modal.privateRepo': 'Private Repo',
    'modal.privateBtn': 'Private Repository',
    'modal.viewRepo': 'View Repository',
    'modal.expandPreview': 'Click to Expand Preview',
    'modal.close': 'Close modal',
    'modal.prevImage': 'Previous screenshot',
    'modal.nextImage': 'Next screenshot',

    // About & Experience
    'about.title': 'Background & Technical Stack',
    'about.philosophyTitle': 'Engineering Philosophy',
    'about.philosophyBody': 'I am an Informatics Engineering graduate dedicated to building resilient Web Back-End architectures and distributed IoT systems. My approach is strictly hands-on: designing low-latency REST APIs and message queues at PT. PAL INDONESIA and CV. Alva Indo Pratama, engineering hybrid Rust + Spring Boot IoT pipelines, and managing self-hosted Linux Docker services.',
    'about.highlights.eduBadge': 'Education',
    'about.highlights.eduTitle': 'State Polytechnic of Malang (D4 Informatics, GPA 3.60/4.00)',
    'about.highlights.eduSub': 'Graduated Aug 2024 — Distributed Systems, Computer Networks & Embedded IoT',
    'about.highlights.expBadge': 'Experience',
    'about.highlights.expTitle': 'PT. PAL INDONESIA & CV. Alva Indo Pratama',
    'about.highlights.expSub': 'Software Engineer & Android Intern — Built async WhatsApp/Telegram notification queues and EyePlus Android IPTV APIs',
    'about.highlights.homeBadge': 'Infrastructure',
    'about.highlights.homeTitle': 'Self-Hosted Microservices Homelab',
    'about.highlights.homeSub': 'Production-style Ubuntu & Fedora Server deployments via Docker, Redis, TimescaleDB & MQTT',
    'about.ecosystemTitle': 'Technical Ecosystem',
    'about.primaryLegend': 'Primary Core Tech',
    'about.toolsLegend': 'Ecosystem & Tools',

    // Skill Categories
    'cat.backend': 'Backend & Cloud Services',
    'cat.mobile': 'Mobile Development (Android Native)',
    'cat.iot': 'IoT & Embedded Hardware',
    'cat.devops': 'DevOps, Linux & Automation',
    'cat.frontend': 'Frontend & Modern Web',

    // Contact
    'contact.title': "Let's Build Something Great Together",
    'contact.desc': 'Whether you have a backend or IoT engineering role, a project proposal, or want to collaborate, reach out directly.',
    'contact.directLabel': 'Direct Email',
    'contact.copyEmail': 'Copy Email',
    'contact.copied': 'Copied!',
    'contact.nameLabel': 'Your Name',
    'contact.namePlaceholder': 'John Doe',
    'contact.emailLabel': 'Your Email',
    'contact.emailPlaceholder': 'john@example.com',
    'contact.messageLabel': 'Message',
    'contact.messagePlaceholder': 'Hi Hilal, I would like to discuss...',
    'contact.sendBtn': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.successMsg': 'Message sent! Thank you for reaching out—I will reply shortly.',
    'contact.errorTitle': 'Unable to send message through the web form.',
    'contact.errorBody': 'Please try again or email me directly at',
    'contact.retryBtn': 'Try Again',

    // Resume Modal
    'resume.title': 'Curriculum Vitae / Resume',
    'resume.download': 'Download PDF',
    'resume.openTab': 'Open in New Tab',
    'resume.fallbackNotice': 'If your browser does not display the embedded PDF below, open it directly in a new tab or download it.',

    // Footer
    'footer.builtWith': 'Engineered with Svelte 5 & Tailwind CSS v4',
    'footer.backToTop': 'Back to top'
  },

  id: {
    // Accessibility & Navbar
    'nav.skip': 'Langsung ke konten utama',
    'nav.projects': 'Proyek',
    'nav.about': 'Tentang',
    'nav.skills': 'Keahlian',
    'nav.contact': 'Kontak',
    'nav.resume': 'Resume',

    // Hero
    'hero.greeting': 'Halo, Saya ',
    'hero.bio': 'Saya seorang Pengembang Back-End dan IoT dengan fondasi kuat di Teknik Informatika. Berpengalaman menjembatani hardware dan software menggunakan Rust, Spring Boot, Laravel, Svelte, dan ESP32 untuk membangun platform siap rilis.',
    'hero.locationLabel': 'Lokasi',
    'hero.locationValue': 'Jawa Timur, ID (Siap Remote)',
    'hero.degreeLabel': 'Pendidikan',
    'hero.degreeValue': 'D4 Teknik Informatika (IPK 3.60)',
    'hero.specialtyLabel': 'Spesialisasi',
    'hero.specialtyValue': 'Backend, Full-Stack & IoT',
    'hero.viewResume': 'Lihat / Unduh Resume',
    'hero.exploreProjects': 'Lihat Proyek',
    'hero.terminalTitle': 'Pengembang Backend & IoT',

    // Projects
    'projects.title': 'Karya Terpilih',
    'projects.desc': 'Jelajahi platform backend, perkakas open-source, dan studi kasus IoT terintegrasi perangkat keras saya.',
    'projects.viewDetails': 'Detail',
    'projects.viewCode': 'Kode',
    'projects.loading': 'Memuat Proyek...',
    'projects.noProjects': 'Tidak ada proyek ditemukan untuk kategori',
    'projects.schematicBadge': 'CLI // HEADLESS',
    'projects.schematicTitle': 'Arsitektur Headless',
    'projects.schematicDesc': 'Daemon sistem / proyek CLI tanpa antarmuka grafis.',
    'projects.cat.all': 'Semua',
    'projects.cat.fullstack': 'Full Stack',
    'projects.cat.iot': 'IoT & Hardware',
    'projects.cat.android': 'Android & Mobile',
    'projects.cat.opensource': 'Open Source',

    // Project Modal
    'modal.overview': 'Ringkasan',
    'modal.keyFeatures': 'Fitur Utama',
    'modal.techStack': 'Stack Teknologi',
    'modal.publicRepo': 'Repositori Publik',
    'modal.privateRepo': 'Repositori Private',
    'modal.privateBtn': 'Repositori Private',
    'modal.viewRepo': 'Lihat Repositori',
    'modal.expandPreview': 'Klik untuk Memperbesar Gambar',
    'modal.close': 'Tutup dialog',
    'modal.prevImage': 'Gambar sebelumnya',
    'modal.nextImage': 'Gambar berikutnya',

    // About & Experience
    'about.title': 'Latar Belakang & Ekosistem Teknis',
    'about.philosophyTitle': 'Filosofi Rekayasa',
    'about.philosophyBody': 'Saya lulusan Teknik Informatika yang berfokus membangun arsitektur Web Back-End yang tangguh dan sistem IoT terdistribusi. Pendekatan saya berpusat pada eksekusi praktis: merancang REST API dan antrean pesan asinkron saat magang di PT. PAL INDONESIA dan CV. Alva Indo Pratama, membangun pipeline IoT Rust + Spring Boot, serta mengelola layanan Docker di server Linux mandiri.',
    'about.highlights.eduBadge': 'Pendidikan',
    'about.highlights.eduTitle': 'Politeknik Negeri Malang (D4 Teknik Informatika, IPK 3.60/4.00)',
    'about.highlights.eduSub': 'Lulus Agu 2024 — Sistem Terdistribusi, Jaringan Komputer & Sistem Tertanam IoT',
    'about.highlights.expBadge': 'Pengalaman',
    'about.highlights.expTitle': 'PT. PAL INDONESIA & CV. Alva Indo Pratama',
    'about.highlights.expSub': 'Magang Software & Android — Membangun antrean notifikasi WhatsApp/Telegram asinkron dan REST API EyePlus Android IPTV',
    'about.highlights.homeBadge': 'Infrastruktur',
    'about.highlights.homeTitle': 'Homelab Microservices Mandiri',
    'about.highlights.homeSub': 'Deployment server Ubuntu & Fedora berbasis Docker, Redis, TimescaleDB & MQTT',
    'about.ecosystemTitle': 'Ekosistem Teknis',
    'about.primaryLegend': 'Teknologi Utama',
    'about.toolsLegend': 'Alat & Ekosistem',

    // Skill Categories
    'cat.backend': 'Layanan Backend & Cloud',
    'cat.mobile': 'Pengembangan Mobile (Android Native)',
    'cat.iot': 'Hardware IoT & Terbenam',
    'cat.devops': 'DevOps, Linux & Otomatisasi',
    'cat.frontend': 'Frontend & Web Modern',

    // Contact
    'contact.title': 'Mari Membangun Sesuatu yang Hebat Bersama',
    'contact.desc': 'Baik Anda memiliki peluang posisi backend/IoT, proposal proyek, atau ingin berkolaborasi, silakan hubungi langsung.',
    'contact.directLabel': 'Email Langsung',
    'contact.copyEmail': 'Salin Email',
    'contact.copied': 'Tersalin!',
    'contact.nameLabel': 'Nama Anda',
    'contact.namePlaceholder': 'Budi Santoso',
    'contact.emailLabel': 'Email Anda',
    'contact.emailPlaceholder': 'budi@example.com',
    'contact.messageLabel': 'Pesan',
    'contact.messagePlaceholder': 'Halo Hilal, saya ingin mendiskusikan...',
    'contact.sendBtn': 'Kirim Pesan',
    'contact.sending': 'Mengirim...',
    'contact.successMsg': 'Pesan terkirim! Terima kasih telah menghubungi—saya akan segera membalas.',
    'contact.errorTitle': 'Gagal mengirim pesan melalui formulir web.',
    'contact.errorBody': 'Silakan coba lagi atau kirim email langsung ke',
    'contact.retryBtn': 'Coba Lagi',

    // Resume Modal
    'resume.title': 'Kurikulum Vitae / Resume',
    'resume.download': 'Unduh PDF',
    'resume.openTab': 'Buka di Tab Baru',
    'resume.fallbackNotice': 'Jika peramban seluler tidak menampilkan PDF di bawah, buka langsung di tab baru atau unduh file.',

    // Footer
    'footer.builtWith': 'Dirancang dengan Svelte 5 & Tailwind CSS v4',
    'footer.backToTop': 'Kembali ke atas'
  }
};

export const t = derived(currentLang, ($lang) => (key: string): string => {
  const dict = translations[$lang] || translations.en;
  return (dict as Record<string, string>)[key] || key;
});
