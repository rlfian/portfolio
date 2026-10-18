const fs = require('fs');

function updateId() {
  const file = 'messages/id.json';
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));

  data.hero.subtitle = "Mahasiswa Teknik Informatika • Junior Web Developer • Pengembang Sistem Cerdas";
  data.hero.description = "Membangun sistem web skalabel dan solusi cerdas di persimpangan <span class='text-primary font-semibold'>Modern Web</span>, <span class='text-secondary font-semibold'>Computer Vision</span>, dan <span class='text-accent font-semibold'>Solusi Digital</span>.";
  data.hero.role = "Junior Web Developer & Informatics Student";

  data.about.subtitle = "Tech Explorer & Problem Solver";
  data.about.description = "Mahasiswa Teknik Informatika di UIN Sunan Gunung Djati Bandung (Penerima Beasiswa PBSB Kemenag RI) dan Junior Web Developer tersertifikasi BNSP. Berpengalaman dalam pengembangan web, computer vision, serta kepemimpinan organisasi sebagai Sekretaris Umum CSSMoRA UIN SGD.";
  data.about.leadIn.signature = "Rio Alfian";
  data.about.leadIn.role = "Junior Web Developer & Informatics Student";
  data.about.leadIn.headlineAI = "AI & Computer Vision Terapan.";
  data.about.leadIn.headlineData = "Sistem Web Skalabel.";
  data.about.leadIn.headlineSoftware = "Solusi Digital Tangguh";
  data.about.leadIn.thesis = "Saya membangun sistem web yang handal dan <span class='text-primary italic font-serif-elegant font-normal'>solusi cerdas</span> yang memberikan dampak nyata bagi masyarakat dan organisasi.";
  data.about.leadIn.scope = "Berfokus pada pengembangan aplikasi web terstruktur, sistem absensi berbasis computer vision, dan digitalisasi administrasi organisasi.";
  data.about.leadIn.bridging = "Menghubungkan logika komputasi dan kebutuhan praktis.";
  data.about.leadIn.integration = "Selain kode, saya merancang alur kerja komprehensif: basis data relasional, antarmuka responsif, dan dokumentasi sistem yang rapi.";

  data.about.coreEngineering.p1 = "Saya mengembangkan aplikasi web dan sistem cerdas menggunakan PHP, JavaScript, Next.js, serta Python dengan OpenCV & Flask untuk kebutuhan Computer Vision.";
  data.about.coreEngineering.p2 = "Berpengalaman membangun sistem arsip surat masuk/keluar untuk KPU Kota Bogor, aplikasi manajemen kas KasKita, dan kalkulator waris Islam SiWaris.";
  data.about.coreEngineering.p3 = "Didukung oleh sertifikasi kompetensi nasional BNSP sebagai Junior Web Developer serta sertifikasi profesional Dicoding (Machine Learning dan SQL).";

  data.about.profile.title = "Membangun <br class='hidden lg:block' /> Solusi Digital <br /> Tempat <span class='text-primary italic font-serif font-light lowercase'>Inovasi</span> <br /> Bertemu Integritas.";
  data.about.profile.narrative = "Sebagai mahasiswa Teknik Informatika di UIN Sunan Gunung Djati Bandung dan Awardee Beasiswa PBSB Kemenag RI, saya memadukan kemampuan rekayasa perangkat lunak dengan kepemimpinan organisasi.";
  data.about.profile.narrative2 = "Menjabat sebagai Sekretaris Umum CSSMoRA UIN SGD Periode 2026/2027, saya memimpin transformasi tata kelola birokrasi dan arsip surat digital organisasi.";

  data.about.closing.experiencesList = [
    {
      company: "CSSMoRA UIN Sunan Gunung Djati Bandung",
      role: "SEKRETARIS UMUM (SECRETARY GENERAL)",
      desc: "Memimpin kesekretariatan organisasi santri beasiswa Kemenag RI, mengelola birokrasi digital, arsip surat, dan koordinasi 4 departemen."
    },
    {
      company: "Komisi Pemilihan Umum (KPU) Kota Bogor",
      role: "WEB DEVELOPER INTERN",
      desc: "Mengembangkan aplikasi web pengelolaan dan pengarsipan surat masuk dan keluar (ErcycleIT) menggunakan PHP dan database MySQL."
    },
    {
      company: "Kementerian Agama RI & UIN SGD",
      role: "PBSB SCHOLAR (TEKNIK INFORMATIKA)",
      desc: "Penerima beasiswa penuh Program Beasiswa Santri Berprestasi menempuh pendidikan S1 Teknik Informatika di UIN Sunan Gunung Djati Bandung."
    },
    {
      company: "Creative Media & Design",
      role: "GRAPHIC & UI/UX DESIGNER",
      desc: "Merancang identitas visual, branding logo 20th PBSB Vision Future, dan prototipe aplikasi mobile Sylcom UI/UX di Figma."
    }
  ];

  data.about.closing.projectsList = [
    {
      title: "SiWaris - Solusi Pembagian Waris untuk Umat",
      desc: "Kalkulator dan sistem pembagian hak waris Islam interaktif sesuai kaidah Faraidh secara akurat, transparan, dan mudah dipahami."
    },
    {
      title: "ErcycleIT - Sistem Arsip Surat KPU Kota Bogor",
      desc: "Sistem informasi pengelolaan arsip surat masuk dan keluar berbasis web dengan database relasional MySQL dan PHP."
    },
    {
      title: "Intelligent Face Recognition Attendance System",
      desc: "Sistem absensi cerdas berbasis Computer Vision real-time menggunakan Python, OpenCV, dan Flask."
    },
    {
      title: "KasKita - Financial & Cash Management App",
      desc: "Platform pencatatan keuangan dan manajemen kas modern fullstack dengan analitik pemasukan dan pengeluaran."
    },
    {
      title: "Sistem Perpustakaan Berbasis QR Code",
      desc: "Sistem sirkulasi dan katalog buku perpustakaan modern dengan pemindaian kartu anggota berbasis QR Code."
    }
  ];

  // Contact / FAQ
  if (data.contact && data.contact.faqData) {
    data.contact.faqData[0].a = "Sebagai mahasiswa Teknik Informatika di UIN Sunan Gunung Djati Bandung dan Junior Web Developer tersertifikasi BNSP, saya berspesialisasi dalam pengembangan aplikasi web (PHP, Next.js, TypeScript), Computer Vision & Machine Learning (Python, OpenCV), serta perancangan sistem informasi digital.";
    data.contact.faqData[1].a = "Tentu saja. Saat ini saya aktif dalam perkuliahan di UIN SGD dan kepengurusan CSSMoRA, serta sangat terbuka untuk proyek freelance, magang, maupun kolaborasi pengembangan software dan solusi AI terapan.";
    data.contact.faqData[2].a = "Untuk aplikasi web modern, saya menggunakan Next.js, React, TypeScript, dan Tailwind CSS, serta PHP/MySQL untuk backend sistem informasi instansi. Untuk kebutuhan computer vision dan AI, saya menggunakan Python, OpenCV, MediaPipe, dan Flask.";
    data.contact.faqData[3].a = "Ya, saya berpengalaman mengembangkan sistem pengarsipan surat untuk instansi pemerintah (KPU Kota Bogor) dan mengelola administrasi serta arsip digital organisasi kemahasiswaan tingkat universitas.";
    data.contact.faqData[4].a = "Cara paling efisien adalah menggunakan formulir kontak di atas atau menghubungi langsung via email di rlfiann26@gmail.com atau WhatsApp di +6285174351599. Saya siap merespons untuk mendiskusikan kebutuhan inisiatif Anda.";
  }

  if (data.chatbot) {
    data.chatbot.subtitle = "Tanya saya tentang Rio Alfian";
  }

  fs.writeFileSync(file, JSON.stringify(data, null, 4));
  console.log('messages/id.json updated successfully.');
}

function updateEn() {
  const file = 'messages/en.json';
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));

  data.hero.subtitle = "Informatics Student • Junior Web Developer • Intelligent Systems Explorer";
  data.hero.description = "Building scalable web applications and intelligent systems at the intersection of <span class='text-primary font-semibold'>Modern Web</span>, <span class='text-secondary font-semibold'>Computer Vision</span>, and <span class='text-accent font-semibold'>Digital Solutions</span>.";
  data.hero.role = "Junior Web Developer & Informatics Student";

  data.about.subtitle = "Tech Explorer & Problem Solver";
  data.about.description = "Informatics student at UIN Sunan Gunung Djati Bandung (PBSB Kemenag RI Scholar) and certified Junior Web Developer (BNSP). Experienced in full-stack web development, computer vision systems, and organizational leadership as Secretary General of CSSMoRA UIN SGD.";
  data.about.leadIn.signature = "Rio Alfian";
  data.about.leadIn.role = "Junior Web Developer & Informatics Student";
  data.about.leadIn.headlineAI = "Applied AI & Computer Vision.";
  data.about.leadIn.headlineData = "Scalable Web Systems.";
  data.about.leadIn.headlineSoftware = "Reliable Digital Solutions";
  data.about.leadIn.thesis = "I engineer reliable web systems and <span class='text-primary italic font-serif-elegant font-normal'>intelligent solutions</span> that drive real impact for communities and organizations.";
  data.about.leadIn.scope = "Focused on structured web development, computer vision-based attendance automation, and digital organizational administration.";
  data.about.leadIn.bridging = "Bridging computational logic with practical societal needs.";
  data.about.leadIn.integration = "Beyond code, I architect end-to-end workflows: relational databases, responsive frontends, and thorough documentation.";

  data.about.coreEngineering.p1 = "I develop web applications and intelligent systems using PHP, JavaScript, Next.js, and Python with OpenCV & Flask for computer vision tasks.";
  data.about.coreEngineering.p2 = "Experienced in building mail archiving systems for KPU Kota Bogor, financial management platforms (KasKita), and Islamic inheritance calculators (SiWaris).";
  data.about.coreEngineering.p3 = "Backed by national vocational certification (BNSP) as Junior Web Developer and professional Dicoding certifications in Machine Learning and SQL.";

  data.about.profile.title = "Building <br class='hidden lg:block' /> Digital Solutions <br /> Where <span class='text-primary italic font-serif font-light lowercase'>Innovation</span> <br /> Meets Integrity.";
  data.about.profile.narrative = "As an Informatics student at UIN Sunan Gunung Djati Bandung and PBSB Kemenag RI Scholar, I fuse software engineering discipline with organizational leadership.";
  data.about.profile.narrative2 = "Serving as Secretary General of CSSMoRA UIN SGD for 2026/2027, I spearhead digital bureaucracy and electronic correspondence management.";

  data.about.closing.experiencesList = [
    {
      company: "CSSMoRA UIN Sunan Gunung Djati Bandung",
      role: "SECRETARY GENERAL (SEKRETARIS UMUM)",
      desc: "Leading university-level secretariat operations for Ministry of Religious Affairs scholarship awardees, managing digital governance and archives."
    },
    {
      company: "General Elections Commission (KPU) Kota Bogor",
      role: "WEB DEVELOPER INTERN",
      desc: "Developed the ErcycleIT web-based correspondence and archive management system utilizing PHP and MySQL database."
    },
    {
      company: "Ministry of Religious Affairs RI & UIN SGD",
      role: "PBSB SCHOLAR (INFORMATICS)",
      desc: "Awarded prestigious full academic scholarship for undergraduate Informatics studies at UIN Sunan Gunung Djati Bandung."
    },
    {
      company: "Creative Media & Design",
      role: "GRAPHIC & UI/UX DESIGNER",
      desc: "Crafted visual identities, 20th PBSB Vision Future branding, and Sylcom mobile UI/UX design systems in Figma."
    }
  ];

  data.about.closing.projectsList = [
    {
      title: "SiWaris - Islamic Inheritance Solution",
      desc: "Interactive web calculator for Islamic inheritance (Faraidh) distribution, accurately resolving shares with transparent breakdowns."
    },
    {
      title: "ErcycleIT - KPU Bogor Mail Archiving System",
      desc: "Full-featured web archive management for incoming and outgoing official correspondence with relational MySQL schema."
    },
    {
      title: "Intelligent Face Recognition Attendance System",
      desc: "Real-time automated attendance tracking powered by Computer Vision, OpenCV, and Flask web services."
    },
    {
      title: "KasKita - Financial & Cash Management App",
      desc: "Modern fullstack financial tracking platform featuring income/expense analytics and organizational ledger workflows."
    },
    {
      title: "QR Code Library Circulation System",
      desc: "Modern library management platform enabling rapid book checkout and member verification via QR code scanning."
    }
  ];

  // Contact / FAQ
  if (data.contact && data.contact.faqData) {
    data.contact.faqData[0].a = "As an Informatics student at UIN Sunan Gunung Djati Bandung and a certified Junior Web Developer (BNSP), I specialize in web application development (PHP, Next.js, TypeScript), Computer Vision & Machine Learning (Python, OpenCV), and digital organizational systems.";
    data.contact.faqData[1].a = "Absolutely. I am currently active in academics at UIN SGD and secretariat leadership at CSSMoRA, and I am always open to freelance projects, internships, and collaborative software initiatives.";
    data.contact.faqData[2].a = "For modern web applications, my stack includes Next.js, React, TypeScript, and Tailwind CSS, as well as PHP & MySQL for institutional systems. For Computer Vision, I leverage Python, OpenCV, MediaPipe, and Flask.";
    data.contact.faqData[3].a = "Yes, I have developed official mail archiving systems for government election commissions (KPU Kota Bogor) and built digital correspondence archives for collegiate organizations.";
    data.contact.faqData[4].a = "The most efficient way is to use the contact form above, reach out via email at rlfiann26@gmail.com, or message via WhatsApp at +6285174351599. I typically respond within 24 hours.";
  }

  if (data.chatbot) {
    data.chatbot.subtitle = "Ask me about Rio Alfian";
  }

  fs.writeFileSync(file, JSON.stringify(data, null, 4));
  console.log('messages/en.json updated successfully.');
}

updateId();
updateEn();
