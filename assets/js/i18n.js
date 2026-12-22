/**
 * assets/js/i18n.js
 * Language toggle (Bahasa Indonesia <-> English US).
 * Source language in the HTML is Indonesian; this file holds the English dictionary
 * and swaps text nodes / attributes at runtime. Choice is saved in localStorage.
 */
(function () {
  const STORAGE_KEY = 'portfolio-lang';

  // Indonesian (as written in HTML) -> English (US)
  const EN = {
    // Header / nav
    'Mochamad Aziz Noviyanto | Senior Full-Stack Developer (Laravel & Flutter)': 'Mochamad Aziz Noviyanto | Senior Full-Stack Developer (Laravel & Flutter)',
    'Tentang': 'About',
    'Layanan': 'Services',
    'Proyek': 'Projects',
    'Keahlian': 'Skills',
    'Pengalaman': 'Experience',
    'Ketersediaan': 'Availability',
    'Tersedia Freelance (Malam)': 'Available for Freelance (Evenings)',
    'Hubungi Saya': 'Contact Me',
    'Layanan Freelance': 'Freelance Services',
    'Proyek & Portofolio': 'Projects & Portfolio',
    'Keahlian Teknis': 'Technical Skills',
    'Pengalaman Kerja': 'Work Experience',
    'Ketersediaan Kerja': 'Work Availability',
    'Mulai Diskusi Proyek (WhatsApp)': 'Start a Project Discussion (WhatsApp)',

    // Hero
    'Spesialis Laravel & Flutter': 'Laravel & Flutter Specialist',
    'Halo! Saya': "Hi! I'm",
    ', lulusan S1 Sistem Informasi dengan': ', an Information Systems graduate with',
    '7+ tahun pengalaman': '7+ years of experience',
    'membangun arsitektur backend tangguh berbasis Laravel & CodeIgniter, penulisan optimasi query database kompleks, serta aplikasi mobile modern dengan Flutter.': 'building robust backend architectures with Laravel & CodeIgniter, writing complex database query optimizations, and developing modern mobile apps with Flutter.',
    'Backend Laravel & API Berperforma Tinggi': 'High-Performance Laravel Backend & APIs',
    '⚡ Dokumentasi API': '⚡ API Docs',
    'Dokumentasi API': 'API Docs',
    'Aplikasi Mobile Flutter (Android & iOS)': 'Flutter Mobile Apps (Android & iOS)',
    '📱 Coba Demo App': '📱 Try the Demo App',
    'Optimasi Raw Query Database Lemot': 'Slow Raw Database Query Optimization',
    'Setup Server VPS & Multi-PHP Nginx': 'VPS Server & Multi-PHP Nginx Setup',
    'Konsultasi Proyek (WhatsApp)': 'Project Consultation (WhatsApp)',
    'Lihat Proyek & Bukti Kerja': 'View Projects & Proof of Work',
    'Print CV': 'Print CV',
    'Sidoarjo, Jawa Timur (Remote WFH)': 'Sidoarjo, East Java (Remote WFH)',
    "S1 Sistem Informasi (UPN 'Veteran' Jatim)": "B.Sc. in Information Systems (UPN 'Veteran' East Java)",
    '7+ Tahun': '7+ Years',
    'Laravel & CodeIgniter': 'Laravel & CodeIgniter',
    'Arsitektur Backend Skala Enterprise': 'Enterprise-Scale Backend Architecture',
    'Flutter & Mobile App': 'Flutter & Mobile Apps',
    'Android & iOS dari nol terintegrasi API': 'Android & iOS from scratch, API-integrated',
    'Jam Freelance Khusus:': 'Dedicated Freelance Hours:',
    '18.00 – 22.00 WIB': '6:00 PM – 10:00 PM WIB (UTC+7)',
    'Available for Remote / Part-Time Work (18:00 – 22:00 WIB)': 'Available for Remote / Part-Time Work (6:00 PM – 10:00 PM WIB)',

    // Highlights
    'Pengalaman Nyata': 'Real Experience',
    'Bukan sekadar teori, teruji di sistem instansi & swasta': 'Not just theory — proven in government & private-sector systems',
    'Kepercayaan Klien': 'Client Trust',
    'Klien puas & mempercayakan ekspansi aplikasi mobile': 'Satisfied client who trusted me with their mobile app expansion',
    'Analisis ➔ Database ➔ API ➔ Mobile ➔ Server VPS': 'Analysis ➔ Database ➔ API ➔ Mobile ➔ VPS Server',
    'Disiplin': 'Discipline',
    'Manajemen Waktu': 'Time Management',
    'Terbiasa sistem tiket (Jira/Trello), transparan & on-time': 'Used to ticketing systems (Jira/Trello), transparent & on-time',

    // Why me
    'Nilai Tambah untuk Calon Klien': 'Added Value for Prospective Clients',
    'Mengapa Memilih Saya untuk Proyek Freelance Anda?': 'Why Choose Me for Your Freelance Project?',
    'Mencari developer freelance yang tidak hanya bisa menulis kode, tetapi juga paham analisis kebutuhan bisnis, arsitektur database, dan deployment server mandiri.': 'Looking for a freelance developer who not only writes code, but also understands business requirements analysis, database architecture, and independent server deployment.',
    'Bekerja Mandiri & Solutif': 'Self-Driven & Solution-Oriented',
    'Anda tidak perlu repot melakukan supervisi teknis mikro. Dari tahap perancangan database, penulisan API, hingga deployment server, saya terbiasa mengeksekusi proyek secara mandiri dan bertanggung jawab penuh.': "You don't need to micromanage technical work. From database design and API development to server deployment, I'm used to executing projects independently and taking full responsibility.",
    'Optimasi Database & Performa': 'Database & Performance Optimization',
    'Aplikasi Anda mulai lambat karena query yang menumpuk? Saya memiliki spesialisasi dalam meracik': 'Is your application getting slow because of piled-up queries? I specialize in crafting',
    'dan indexing database (MySQL/MariaDB/SQL Server) agar aplikasi kembali melesat cepat.': 'and database indexing (MySQL/MariaDB/SQL Server) to make your application blazing fast again.',
    'Jam Malam Fokus & Terjadwal': 'Focused & Scheduled Evening Hours',
    'Dengan jadwal kerja freelance resmi (18:00 – 22:00 WIB, Senin – Minggu), waktu pengerjaan proyek Anda teralokasi khusus tanpa bentrok dengan kesibukan siang, didukung komunikasi yang responsif.': 'With an official freelance schedule (6:00 PM – 10:00 PM WIB, Monday – Sunday), your project time is specifically allocated without conflicting with my daytime job, backed by responsive communication.',

    // Services
    'Layanan Freelance yang Siap Saya Kerjakan': 'Freelance Services I Can Deliver',
    'Pilih kebutuhan sistem Anda. Saya siap membantu dari awal perancangan hingga aplikasi siap digunakan oleh pengguna.': 'Choose what your system needs. I can help from the initial design all the way until the application is ready for users.',
    'Backend & RESTful API (Laravel)': 'Backend & RESTful API (Laravel)',
    'Pembangunan arsitektur backend yang aman, terstruktur, dan scalable menggunakan framework Laravel / CodeIgniter / Java Spring Boot untuk melayani jutaan request data.': 'Building secure, structured, and scalable backend architectures using Laravel / CodeIgniter / Java Spring Boot to serve millions of data requests.',
    'Teknologi Terkait:': 'Related Technologies:',
    'Pengembangan aplikasi mobile dari nol dengan Flutter. Tampilan modern, responsif, dan terintegrasi mulus dengan backend API sistem Anda.': 'Building mobile apps from scratch with Flutter. Modern, responsive UI that integrates seamlessly with your system’s backend API.',
    'Optimasi Query & Troubleshooting Database': 'Query Optimization & Database Troubleshooting',
    'Mendiagnosis dan memperbaiki bottleneck database yang membuat sistem lambat. Penulisan raw query kompleks, perbaikan indexing, dan struktur relasi database.': 'Diagnosing and fixing database bottlenecks that slow your system down. Writing complex raw queries, improving indexing, and restructuring database relations.',
    'Setup Server VPS & Multi-Version PHP': 'VPS Server & Multi-Version PHP Setup',
    'Konfigurasi server produksi Linux (Ubuntu/Debian), Nginx web server, SSL, domain, dan setup multi-versi PHP dalam 1 server (misal: CI2 PHP 5.6 + Laravel PHP 8.2).': 'Configuring Linux production servers (Ubuntu/Debian), Nginx web server, SSL, domains, and multi-version PHP setup on a single server (e.g., CI2 on PHP 5.6 + Laravel on PHP 8.2).',
    'Maintenance & Upgrade Fitur Legacy': 'Legacy Maintenance & Feature Upgrades',
    'Melanjutkan proyek yang terhenti, memperbaiki bug sistem yang ada, memperbarui fitur baru pada aplikasi lama berbasis CodeIgniter 2/4 atau Angular.': 'Continuing stalled projects, fixing bugs in existing systems, and adding new features to legacy applications built on CodeIgniter 2/4 or Angular.',
    'Integrasi Sistem & Pihak Ketiga (3rd Party)': 'System & Third-Party Integrations',
    'Menghubungkan aplikasi web/mobile Anda dengan Payment Gateway (Midtrans/Xendit), WhatsApp Gateway, SMS OTP, atau API pihak ketiga lainnya.': 'Connecting your web/mobile app with payment gateways (Midtrans/Xendit), WhatsApp Gateway, SMS OTP, or other third-party APIs.',

    // Projects
    'Proyek Pilihan & Studi Kasus': 'Featured Projects & Case Studies',
    'Berikut adalah beberapa proyek nyata yang telah saya bangun, mencakup sistem manajemen skala instansi hingga aplikasi mobile terintegrasi.': "Here are some real projects I've built, ranging from institution-scale management systems to integrated mobile apps.",
    'Semua': 'All',
    'Laravel & Backend': 'Laravel & Backend',
    'Mobile Flutter': 'Flutter Mobile',
    'Database & Server': 'Database & Server',
    'Repeat Order Client': 'Repeat Order Client',
    'Freelance Project (2024 – Awal 2025)': 'Freelance Project (2024 – Early 2025)',
    'Full-Stack & Mobile': 'Full-Stack & Mobile',
    'Sistem Manajemen Tambak Udang & Mobile App Monitoring': 'Shrimp Farm Management System & Monitoring Mobile App',
    'Menyelesaikan maintenance sistem web manajemen tambak berbasis CodeIgniter tepat waktu. Karena kepuasan hasil kerja, klien memberikan': 'Completed maintenance of a CodeIgniter-based shrimp farm management web system on time. Thanks to the client’s satisfaction with the work, they placed a',
    'untuk merancang & membangun aplikasi mobile baru dari nol menggunakan': 'to design & build a brand-new mobile app from scratch using',
    'yang diintegrasikan dengan backend': 'integrated with a',
    'Status: Selesai Tepat Waktu': 'Status: Completed On Time',
    'Coba Demo App': 'Try the Demo App',
    'Detail Kasus': 'Case Details',
    'Sep 2022 – Sekarang': 'Sep 2022 – Present',
    'Pemerintah Provinsi Jawa Timur': 'East Java Provincial Government',
    'Arsitektur Backend & Optimasi Query Sistem Operasional': 'Backend Architecture & Operational System Query Optimization',
    'Dipercaya penuh merancang arsitektur backend Laravel untuk kebutuhan operasional birokrasi, optimasi raw query data kompleks tanpa supervisi ketat, perbaikan UI/UX menu kantor, serta sukses mengkonfigurasi server produksi multi-versi PHP (CI 2 legacy + Laravel baru) tanpa konflik.': 'Fully trusted to design the Laravel backend architecture for bureaucratic operations, optimize complex raw data queries without close supervision, improve the UI/UX of office menus, and successfully configure a multi-version PHP production server (legacy CI 2 + new Laravel) without conflicts.',
    'Status: Aktif & Terawat': 'Status: Active & Maintained',
    'Lihat Detail Kasus': 'View Case Details',
    'Remote Team Collaboration (3 Bulan)': 'Remote Team Collaboration (3 Months)',
    'Back-End Developer': 'Back-End Developer',
    'Backend Microservice & API Component (Java Spring Boot)': 'Backend Microservice & API Component (Java Spring Boot)',
    'Berkontribusi dalam pengembangan arsitektur dan komponen backend menggunakan Java Spring Boot. Bekerja remote terstruktur berbasis sistem tiketing Agile (Jira/Trello), code review ketat, dan integrasi API antartim secara transparan.': 'Contributed to developing backend architecture and components with Java Spring Boot. Worked remotely in a structured way using an Agile ticketing system (Jira/Trello), strict code reviews, and transparent cross-team API integration.',
    'Status: Project Collaboration': 'Status: Project Collaboration',
    'PT. Primavisi Globalindo (2018 – 2022)': 'PT. Primavisi Globalindo (2018 – 2022)',
    'Web & Android Programmer': 'Web & Android Programmer',
    'Enterprise Business Platform & Modul Android Operasional': 'Enterprise Business Platform & Operational Android Module',
    'Mengembangkan fitur aplikasi internal menggunakan framework Angular, merancang query database skala besar berkala untuk penyusunan laporan operasional bisnis, serta menjaga stabilitas modul berbasis Android agar bebas crash.': 'Developed internal application features with the Angular framework, designed large-scale periodic database queries for business operational reports, and kept the Android-based module stable and crash-free.',
    'Status: 4 Tahun Berkelanjutan': 'Status: 4 Continuous Years',

    // Skills
    'Keahlian Teknis & Tech Stack': 'Technical Skills & Tech Stack',
    'Keahlian praktis yang telah diasah selama lebih dari 7 tahun dalam menangani aplikasi berskala kecil hingga enterprise.': 'Practical skills honed over more than 7 years handling applications from small scale to enterprise.',
    'Backend & Framework': 'Backend & Frameworks',
    'Mobile & Frontend': 'Mobile & Frontend',
    'Database Management': 'Database Management',
    'Spesialis': 'Specialist',
    'Index & Query Profiling': 'Index & Query Profiling',
    'Server & Workflow': 'Server & Workflow',
    'DevOps & Tools': 'DevOps & Tools',
    'Jira / Trello / Tiket': 'Jira / Trello / Tickets',
    'Kemampuan Bahasa:': 'Language Skills:',
    'Indonesia (Aktif / Native) • Inggris (Aktif / Technical Working Proficiency)': 'Indonesian (Native) • English (Active / Technical Working Proficiency)',
    'Siap berkomunikasi untuk klien lokal maupun internasional': 'Ready to communicate with both local and international clients',

    // Experience
    'Pengalaman Kerja & Karir Profesional': 'Work Experience & Professional Career',
    'Perjalanan dedikasi selama lebih dari 7 tahun dalam dunia software development.': 'A journey of dedication spanning more than 7 years in software development.',
    'Full-Stack Developer – Pemerintah Provinsi Jawa Timur': 'Full-Stack Developer – East Java Provincial Government',
    'Full-Time (On-site)': 'Full-Time (On-site)',
    'Surabaya, Jawa Timur': 'Surabaya, East Java',
    'Dipercaya penuh dalam merancang, membangun, dan memelihara arsitektur backend aplikasi berbasis Laravel untuk kebutuhan operasional pemerintahan.': 'Fully trusted to design, build, and maintain the backend architecture of a Laravel-based application for government operations.',
    'Secara mandiri mengolah dan menyajikan data melalui optimasi raw query database kompleks sesuai kebutuhan pihak manajemen tanpa perlu supervisi teknis yang ketat.': 'Independently processed and presented data through complex raw database query optimization to meet management needs, without requiring close technical supervision.',
    'Melakukan inisiatif optimasi UI/UX serta efisiensi menu sistem internal kantor, berhasil meningkatkan produktivitas dan kecepatan kerja pengguna.': 'Took the initiative to optimize the UI/UX and streamline the internal office system menus, successfully improving user productivity and work speed.',
    'Melakukan konfigurasi dan pemeliharaan server produksi agar dapat menjalankan multi-versi PHP secara bersamaan (mengakomodasi sistem legacy CI 2 dan sistem baru berbasis Laravel) tanpa bentrok.': 'Configured and maintained the production server to run multiple PHP versions simultaneously (accommodating the legacy CI 2 system and the new Laravel-based system) without conflicts.',
    '2024 – Awal 2025': '2024 – Early 2025',
    'Remote Full-Stack Developer – Freelance Project (PT. Nagrofaqua)': 'Remote Full-Stack Developer – Freelance Project (PT. Nagrofaqua)',
    'Part-Time / Project-Based (Repeat Client)': 'Part-Time / Project-Based (Repeat Client)',
    'Bertanggung jawab atas maintenance dan pengembangan fitur pada aplikasi manajemen tambak udang berbasis CodeIgniter hingga selesai tepat waktu di awal tahun 2025.': 'Responsible for maintenance and feature development on a CodeIgniter-based shrimp farm management application, completed on time in early 2025.',
    'Mendapatkan kepercayaan kembali dari klien (': 'Earned renewed trust from the client (',
    ') karena kepuasan hasil kerja, untuk memperluas sistem ke versi aplikasi mobile.': ') thanks to their satisfaction with the work, to extend the system into a mobile app version.',
    'Merancang dan membangun aplikasi mobile dari nol menggunakan Flutter, yang diintegrasikan dengan backend berbasis Laravel REST API.': 'Designed and built a mobile app from scratch using Flutter, integrated with a Laravel REST API backend.',
    'Project (3 Bulan)': 'Project (3 Months)',
    'Remote Back-End Developer – Project Collaboration': 'Remote Back-End Developer – Project Collaboration',
    'Remote Team Collaboration': 'Remote Team Collaboration',
    'Berkontribusi dalam pengembangan arsitektur dan komponen backend menggunakan framework Java Spring Boot.': 'Contributed to developing backend architecture and components using the Java Spring Boot framework.',
    'Beradaptasi secara cepat dengan manajemen proyek modern berbasis Sistem Tiketing untuk penyelesaian task yang terstruktur dan transparan.': 'Quickly adapted to modern ticket-based project management for structured and transparent task completion.',
    'Berhasil menyelaraskan alur pengerjaan teknis dalam lingkungan kerja remote berskala tim terorganisir.': 'Successfully aligned technical workflows within an organized, team-scale remote work environment.',
    '2018 – Agust 2022': '2018 – Aug 2022',
    'Web & Android Programmer – PT. Primavisi Globalindo': 'Web & Android Programmer – PT. Primavisi Globalindo',
    'Full-Time (4 Tahun)': 'Full-Time (4 Years)',
    'Mengembangkan dan melakukan pemeliharaan (maintenance) fitur serta menu baru pada aplikasi internal menggunakan framework Angular.': 'Developed and maintained new features and menus in an internal application using the Angular framework.',
    'Merancang penulisan query database secara berkala untuk kebutuhan penyusunan laporan operasional dan penajaman performa menu baru.': 'Regularly designed database queries for operational reporting and to sharpen the performance of new menus.',
    'Memastikan stabilitas jalannya aplikasi web dan modul berbasis Android agar sesuai dengan kebutuhan klien perusahaan.': "Ensured the web application and Android-based module ran stably and met the company's client requirements.",
    'Strata 1 (S1) Sistem Informasi': "Bachelor's Degree (S1) in Information Systems",
    'Lulus 2018': 'Graduated 2018',
    'UPN "Veteran" Jawa Timur (Studi 4 Tahun Tepat Waktu)': 'UPN "Veteran" East Java (Completed in 4 Years, On Time)',
    'Menyelesaikan proyek tugas akhir pembuatan aplikasi bekerja sama dengan Dinas Komunikasi dan Informatika Provinsi Jawa Timur dalam waktu 1 bulan kerja.': 'Completed a final-year application project in collaboration with the East Java Provincial Communication and Informatics Office within 1 working month.',

    // Availability
    'Jadwal Khusus Freelance Aktif': 'Active Freelance Schedule',
    'Informasi Ketersediaan Kerja (Availability)': 'Work Availability Information',
    'Saya menyediakan slot pengerjaan proyek freelance dengan jam kerja terfokus yang terjadwal rutin setiap hari. Cocok untuk Anda yang membutuhkan developer komitmen tinggi tanpa resiko proyek ditinggalkan di tengah jalan.': 'I offer freelance project slots with focused working hours scheduled routinely every day. Ideal if you need a highly committed developer without the risk of your project being abandoned midway.',
    'Waktu Kerja Terjadwal': 'Scheduled Working Hours',
    'Senin – Minggu': 'Monday – Sunday',
    'Pukul 18.00 – 22.00 WIB (4 jam / hari)': '6:00 PM – 10:00 PM WIB (4 hours / day)',
    'Mode Pengerjaan': 'Work Mode',
    '100% Remote (WFH)': '100% Remote (WFH)',
    'Workstation prima, koneksi stabil & daily update': 'Solid workstation, stable connection & daily updates',
    'Kelebihan Kerja Sama:': 'Why Work With Me:',
    'Memiliki manajemen waktu yang matang, terbiasa alur kerja sistem tiket/task (Jira/Trello), serta siap bekerja mandiri dari analisis hingga deployment server.': 'Strong time management, familiar with ticket/task-based workflows (Jira/Trello), and ready to work independently from analysis through server deployment.',

    // Contact
    'Punya Proyek yang Siap Dikerjakan?': 'Have a Project Ready to Build?',
    'Diskusikan sekarang dan dapatkan estimasi teknis serta timeline pengerjaan yang realistis.': 'Discuss it now and get a technical estimate and a realistic delivery timeline.',
    'Hubungi via WhatsApp': 'Contact via WhatsApp',
    'Mulai Diskusi Kebutuhan Sistem Anda': 'Start Discussing Your System Needs',
    'Isi form cepat di bawah ini untuk langsung membuka obrolan WhatsApp dengan format pesan yang telah tersusun rapi.': 'Fill in the quick form below to open a WhatsApp chat with a neatly formatted message.',
    'Kontak Langsung': 'Direct Contact',
    'WhatsApp / Telp': 'WhatsApp / Phone',
    'Nomor Alternatif': 'Alternate Number',
    'Email Resmi': 'Official Email',
    'LinkedIn Profile': 'LinkedIn Profile',
    'Jaminan Kualitas Freelance:': 'Freelance Quality Guarantee:',
    'Semua kode ditulis dengan standar rapi, didokumentasikan, dan siap diserahterimakan kepada tim internal Anda berikut panduan deployment.': 'All code is written to clean standards, documented, and ready to be handed over to your internal team along with a deployment guide.',
    'Kirim Brief Proyek ke WhatsApp': 'Send Project Brief to WhatsApp',
    'Formulir ini akan otomatis merangkai pesan WhatsApp yang siap Anda kirimkan.': 'This form will automatically compose a WhatsApp message ready for you to send.',
    'Nama / Perusahaan Anda': 'Your Name / Company',
    'Kebutuhan Proyek': 'Project Type',
    'Backend / REST API (Laravel)': 'Backend / REST API (Laravel)',
    'Aplikasi Mobile Flutter': 'Flutter Mobile App',
    'Optimasi Query Database Lemot': 'Slow Database Query Optimization',
    'Setup Server VPS / Multi-PHP': 'VPS Server / Multi-PHP Setup',
    'Maintenance & Fitur Aplikasi Lama': 'Legacy App Maintenance & Features',
    'Konsultasi Teknis Lainnya': 'Other Technical Consultation',
    'Estimasi Budget / Target Selesai (Opsional)': 'Estimated Budget / Target Deadline (Optional)',
    'Deskripsi Singkat Kebutuhan Anda': 'Brief Description of Your Needs',
    'Kirim Brief & Buka WhatsApp Sekarang': 'Send Brief & Open WhatsApp Now',

    // Footer
    'Full-Stack & Mobile Developer (Sidoarjo, Jawa Timur)': 'Full-Stack & Mobile Developer (Sidoarjo, East Java)',
    'Kontak': 'Contact',
    '© 2026 Mochamad Aziz Noviyanto. All rights reserved.': '© 2026 Mochamad Aziz Noviyanto. All rights reserved.',
    'Designed for GitHub Pages & Freelance Showcases': 'Designed for GitHub Pages & Freelance Showcases',

    // Modal & toast
    'Judul Proyek': 'Project Title',
    'Nama Klien / Perusahaan': 'Client / Company Name',
    'Deskripsi Proyek': 'Project Description',
    'Teknologi yang Digunakan': 'Technologies Used',
    'Pencapaian & Kontribusi Utama': 'Key Achievements & Contributions',
    'Ingin membangun sistem serupa?': 'Want to build a similar system?',
    'Live Demo App': 'Live Demo App',
    'Diskusikan Sekarang': 'Discuss Now',
    'Teks berhasil disalin': 'Text copied successfully'
  };

  // Attributes (Indonesian -> English)
  const EN_ATTR = {
    'Cetak atau Simpan Halaman sebagai PDF': 'Print or Save Page as PDF',
    'Aplikasi Tambak Udang PT Nagrofaqua': 'PT Nagrofaqua Shrimp Farm App',
    'Sistem Informasi Pemprov Jawa Timur': 'East Java Provincial Government Information System',
    'Salin Nomor': 'Copy Number',
    'Buka WhatsApp': 'Open WhatsApp',
    'Salin Email': 'Copy Email',
    'Contoh: Pak Budi / PT. Maju Jaya': 'e.g., Mr. Smith / Acme Corp.',
    'Contoh: Deadline 1 Bulan / Budget 10 - 20 Jt': 'e.g., 1 month deadline / Budget \$1,000 - \$2,000',
    'Ceritakan gambaran singkat sistem yang ingin dibangun atau kendala teknis yang sedang dialami...': 'Briefly describe the system you want to build or the technical issues you are facing...',
    'Mochamad Aziz Noviyanto | Senior Full-Stack Developer (Laravel & Flutter)': 'Mochamad Aziz Noviyanto | Senior Full-Stack Developer (Laravel & Flutter)',
    'Portofolio resmi Mochamad Aziz Noviyanto. Senior Full-Stack & Mobile Developer dengan 7+ tahun pengalaman. Spesialis Laravel, Flutter, optimasi query database, dan infrastruktur server VPS. Tersedia untuk proyek freelance & remote.': 'Official portfolio of Mochamad Aziz Noviyanto. Senior Full-Stack & Mobile Developer with 7+ years of experience. Specialist in Laravel, Flutter, database query optimization, and VPS server infrastructure. Available for freelance & remote projects.',
    '7+ Tahun Pengalaman Membangun Backend Tangguh, Aplikasi Mobile Flutter, & Optimasi Database. Tersedia untuk Proyek Freelance (18:00 - 22:00 WIB).': '7+ Years of Experience Building Robust Backends, Flutter Mobile Apps, & Database Optimization. Available for Freelance Projects (6:00 PM - 10:00 PM WIB).',
    'Senior Full-Stack & Mobile Developer (Laravel, Flutter, MySQL, VPS). Tersedia untuk Proyek Freelance.': 'Senior Full-Stack & Mobile Developer (Laravel, Flutter, MySQL, VPS). Available for Freelance Projects.'
  };

  const ATTRS = ['placeholder', 'title', 'alt', 'aria-label', 'content'];

  // Case study modal data (English); Indonesian lives in main.js
  const PROJECTS_EN = {
    'pemprov-jatim': {
      title: 'Backend Architecture & Operational Management Information System',
      client: 'East Java Provincial Government (Sep 2022 – Present)',
      role: 'Full-Stack Developer (Full-Time)',
      desc: 'Developing enterprise-scale backend architecture for regional government bureaucracy operations with high reliability standards and multi-version PHP management.',
      highlights: [
        'Designed and maintained the Laravel-based backend architecture for vital operational needs.',
        'Independently optimized complex raw database queries to deliver instant reports without lag.',
        'Led UI/UX updates and internal menu streamlining, noticeably improving staff productivity.',
        'Configured a multi-version PHP production server without conflicts, running the legacy CI 2 app alongside the modern Laravel system.'
      ]
    },
    'nagrofaqua': {
      title: 'Mobile App & Integrated Shrimp Farm Management System',
      client: 'PT. Nagrofaqua (2024 – Early 2025)',
      role: 'Remote Full-Stack Developer (Project-Based / Repeat Client)',
      desc: 'On-time completion of CodeIgniter web system maintenance led to client satisfaction and a repeat order to design and launch a Flutter mobile app from scratch, integrated with a Laravel RESTful API.',
      highlights: [
        'Completed maintenance and fixes of the core CI-based farm management features on time in early 2025.',
        'Received a repeat order because the client was satisfied with response speed and code quality.',
        'Built the shrimp farm monitoring mobile app from scratch using Flutter (iOS & Android).',
        'Integrated the Laravel REST API for real-time monitoring of pond water quality, feeding schedules, and harvest cycles.'
      ]
    },
    'java-collaboration': {
      title: 'Backend Microservice Component Architecture Development',
      client: 'Project Collaboration Team (3 Months)',
      role: 'Remote Back-End Developer',
      desc: 'Collaborated on developing high-performance backend components with an organized, remote-scale team using the Java Spring Boot ecosystem and a ticket management system.',
      highlights: [
        'Contributed to developing robust backend architecture and components with Java Spring Boot.',
        'Delivered tasks transparently and with discipline using an Agile workflow & ticketing system.',
        'Synchronized technical workflows across developers in an organized remote environment.'
      ]
    },
    'primavisi': {
      title: 'Enterprise Business Platform & Operational Android Module',
      client: 'PT. Primavisi Globalindo (2018 – August 2022)',
      role: 'Web & Android Programmer (Full-Time)',
      desc: 'Built internal application features with the Angular framework, tuned large-scale database query performance, and ensured the stability of Android-based modules.',
      highlights: [
        'Developed and maintained new features and dynamic menus in an internal application using Angular.',
        'Regularly designed raw database queries to compile operational analytics reports for clients.',
        'Ensured the web application and Android module remained stable and met company client requirements.'
      ]
    }
  };

  const T = {
    toast: { id: 'Teks berhasil disalin', en: 'Text copied successfully' }
  };

  const textOrig = new WeakMap(); // text node -> original Indonesian text
  const attrOrig = new WeakMap(); // element -> { attr: original }
  let lang = 'id';

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  function applyText(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        const p = n.parentNode && n.parentNode.nodeName;
        if (p === 'SCRIPT' || p === 'STYLE') return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      if (!textOrig.has(n)) textOrig.set(n, n.nodeValue);
      const orig = textOrig.get(n);
      if (lang === 'id') { n.nodeValue = orig; return; }
      const en = EN[norm(orig)];
      if (en !== undefined) {
        const lead = orig.match(/^\s*/)[0];
        const trail = orig.match(/\s*$/)[0];
        n.nodeValue = lead + en + trail;
      }
    });
  }

  function applyAttrs() {
    document.querySelectorAll('[placeholder],[title],[alt],[aria-label],meta[content]').forEach(el => {
      let store = attrOrig.get(el);
      if (!store) { store = {}; attrOrig.set(el, store); }
      ATTRS.forEach(a => {
        if (!el.hasAttribute(a)) return;
        if (!(a in store)) store[a] = el.getAttribute(a);
        const orig = store[a];
        if (lang === 'id') el.setAttribute(a, orig);
        else if (EN_ATTR[norm(orig)] !== undefined) el.setAttribute(a, EN_ATTR[norm(orig)]);
      });
    });
  }

  function updateToggle() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('bg-blue-600', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('text-slate-600', !active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setLang(next) {
    lang = next === 'en' ? 'en' : 'id';
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    document.documentElement.lang = lang === 'en' ? 'en-US' : 'id';
    applyText(document.body);
    applyAttrs();
    const titleEl = document.querySelector('title');
    if (titleEl) {
      if (!titleEl.dataset.orig) titleEl.dataset.orig = titleEl.textContent;
      titleEl.textContent = lang === 'en' ? (EN_ATTR[norm(titleEl.dataset.orig)] || titleEl.dataset.orig) : titleEl.dataset.orig;
    }
    updateToggle();
    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
  }

  // Public helpers used by main.js
  window.I18N = {
    get lang() { return lang; },
    projectsEn: PROJECTS_EN,
    // Translate a dynamic Indonesian string (e.g. select option values) to the current language
    t(idText) {
      if (lang !== 'en') return idText;
      return EN[norm(idText)] || EN_ATTR[norm(idText)] || idText;
    },
    toast: () => T.toast[lang],
    setLang
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.dataset.lang));
    });
    let saved = 'id';
    try { saved = localStorage.getItem(STORAGE_KEY) || 'id'; } catch (e) { /* ignore */ }
    setLang(saved);
  });
})();
