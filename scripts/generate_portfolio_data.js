const fs = require('fs');

const portfolioTsContent = `import { PortfolioData } from '@/types';

export const portfolioData: PortfolioData = {
    personal: {
        name: 'Rio Alfian',
        title: 'Junior Web Developer & Informatics Student',
        subtitle: 'Informatics Student • Junior Web Developer | Tech Explorer & Creative Media Enthusiast',
        bio: 'Mahasiswa Teknik Informatika di UIN Sunan Gunung Djati Bandung (Penerima Beasiswa PBSB Kemenag RI) dan Junior Web Developer tersertifikasi BNSP. Berpengalaman dalam pengembangan aplikasi web (PHP, JavaScript, Next.js), sistem Computer Vision dengan Python & OpenCV, serta kepemimpinan organisasi sebagai Sekretaris Umum CSSMoRA UIN SGD. Memiliki dedikasi untuk membangun solusi teknologi yang berdampak nyata, berkinerja tinggi, dan bermanfaat bagi masyarakat.',
        avatar: '/about/rio-alfian.webp',
        location: 'Bekasi / Bandung, Jawa Barat, Indonesia',
        email: 'rlfiann26@gmail.com',
        phone: '+6285174351599',
        resumeUrl: '/resume',
        website: 'https://github.com/rlfian',
        languages: [
            { name: 'Indonesian', level: 'Native' },
            { name: 'English', level: 'Limited Working' },
            { name: 'Arabic', level: 'Elementary' },
        ],
        socialLinks: [
            {
                platform: 'GitHub',
                url: 'https://github.com/rlfian',
                icon: 'github',
                username: 'rlfian',
            },
            {
                platform: 'LinkedIn',
                url: 'https://linkedin.com/in/rio-alfian',
                icon: 'linkedin',
                username: 'Rio Alfian',
            },
            {
                platform: 'Instagram',
                url: 'https://instagram.com/rlfiann_',
                icon: 'instagram',
                username: 'rlfiann_',
            },
        ],
    },
    projects: [
        {
            id: 'project-1',
            slug: 'siwaris-aplikasi-pembagian-waris',
            title: 'SiWaris - Solusi Pembagian Waris untuk Umat',
            description: 'Aplikasi web interaktif untuk menghitung dan menyelesaikan pembagian hak waris Islam (Faraidh) secara akurat, transparan, dan sesuai syariat.',
            longDescription: 'SiWaris adalah aplikasi web interaktif yang dikembangkan untuk memudahkan umat muslim dalam menghitung hak dan bagian waris secara akurat sesuai ketentuan ilmu Faraidh. Sistem ini menghitung otomatis bagian Ashabul Furudh dan Ashabah, mengakomodasi kondisi Awal dan Radd, serta menampilkan rincian persentase dan nominal harta secara transparan.',
            techStack: ['JavaScript', 'HTML5', 'CSS3', 'Responsive Design'],
            tools: ['VS Code', 'Git', 'GitHub'],
            status: 'completed',
            repoUrl: 'https://github.com/rlfian/Siwaris',
            demoUrl: '#',
            startDate: '2026-09-01',
            role: 'Lead Developer & Creator',
            customTimeline: 'September 2026',
            team: 'Personal Project',
            highlights: ['Kalkulasi Faraidh Otomatis', 'Rincian Hak Ahli Waris Lengkap', 'Visualisasi Pembagian Transparan'],
            category: 'Web Application',
            features: [
                {
                    title: 'Fitur Utama',
                    items: [
                        '**Kalkulasi Ahli Waris Otomatis**: Menghitung hak waris untuk suami, istri, anak, orang tua, kakek-nenek, dan saudara sesuai kaidah Faraidh.',
                        '**Penanganan Kasus Khusus**: Mendukung perhitungan hijab hirman, hijab nuqsan, ashabah binafsihi/bi-ghairihi/ma\\'a ghairihi.',
                        '**Tampilan Nominal Transparan**: Mengubah total harta peninggalan menjadi porsi rupiah yang jelas dan adil.'
                    ]
                },
                {
                    title: 'Antarmuka & Pengalaman Pengguna',
                    items: [
                        '**Simulasi Bertahap**: Formulir interaktif dengan validasi relasi keluarga yang ramah pemula.',
                        '**Desain Responsif**: Nyaman diakses melalui smartphone, tablet, maupun komputer desktop.'
                    ]
                }
            ],
            installation: [
                {
                    title: 'Clone & Jalankan',
                    cmd: 'git clone https://github.com/rlfian/Siwaris.git && cd Siwaris',
                    type: 'code'
                },
                {
                    title: 'Buka di Browser',
                    cmd: 'Buka file index.html di browser favorit Anda.',
                    type: 'text'
                }
            ],
            challengesAndSolutions: [
                {
                    problem: 'Kompleksitas aturan Faraidh dan perbedaan porsi pembagian ketika total bagian melebihi atau kurang dari 1.',
                    solution: 'Mengimplementasikan logika algoritma Awal dan Radd yang teruji secara fiqih untuk menyeimbangkan distribusi harta secara matematis dan syar\\'i.'
                }
            ]
        },
        {
            id: 'project-2',
            slug: 'ercycleit-sistem-arsip-surat-kpu',
            title: 'ErcycleIT - Sistem Informasi Arsip Surat KPU Kota Bogor',
            description: 'Sistem manajemen pengarsipan surat masuk dan keluar berbasis web yang dibangun untuk digitalisasi birokrasi di KPU Kota Bogor.',
            longDescription: 'ErcycleIT adalah sistem informasi berbasis web yang dikembangkan khusus saat melaksanakan Praktik Kerja Industri (Prakerin) di Komisi Pemilihan Umum (KPU) Kota Bogor. Aplikasi ini mengotomatiskan pengelolaan surat masuk, surat keluar, penomoran surat otomatis antar bagian, serta pelacakan disposisi berkas secara terstruktur.',
            techStack: ['PHP', 'MySQL', 'Bootstrap', 'jQuery', 'AdminLTE'],
            tools: ['XAMPP', 'VS Code', 'phpMyAdmin'],
            status: 'completed',
            repoUrl: 'https://github.com/rlfian',
            demoUrl: '#',
            startDate: '2023-08-01',
            endDate: '2023-10-31',
            role: 'Full Stack Web Developer Intern',
            customTimeline: 'Agustus - Oktober 2023',
            team: 'KPU Kota Bogor Internship Team',
            highlights: ['Penomoran Surat Otomatis', 'Manajemen Disposisi Berkas', 'Role-Based Access Control'],
            category: 'Web Application',
            features: [
                {
                    title: 'Manajemen Korespondensi',
                    items: [
                        '**Pengarsipan Surat Masuk & Keluar**: Pencatatan metadata surat, pengunggah scan berkas, dan penomoran agenda resmi.',
                        '**Penomoran Otomatis Antar Bagian**: Meminimalisir nomor surat ganda dan mempercepat alur kerja internal divisi.',
                        '**Pelacakan Disposisi**: Memantau perjalanan dan instruksi pimpinan terhadap surat secara real-time.'
                    ]
                },
                {
                    title: 'Keamanan & Pelaporan',
                    items: [
                        '**Multi-Role Authentication**: Pemisahan hak akses antara Administrator dan Bagian/Divisi.',
                        '**Ekspor Rekap Laporan**: Pembuatan laporan rekapitulasi surat bulanan dan tahunan dalam format siap cetak.'
                    ]
                }
            ],
            installation: [
                {
                    title: 'Setup Web Server & Database',
                    cmd: 'Pindahkan project ke folder htdocs XAMPP, import file db_surat.sql ke phpMyAdmin, dan sesuaikan konfigurasi koneksi.php.',
                    type: 'text'
                }
            ],
            challengesAndSolutions: [
                {
                    problem: 'Proses pencatatan manual surat sering memicu duplikasi nomor surat dan lambatnya pencarian arsip fisik.',
                    solution: 'Merancang skema database relasional terindeks dan mekanisme auto-increment nomor surat dengan filter pencarian instan.'
                }
            ]
        },
        {
            id: 'project-3',
            slug: 'face-recognition-attendance-system',
            title: 'Intelligent Face Recognition Attendance System',
            description: 'Sistem absensi cerdas otomatis berbasis Computer Vision dan Face Recognition real-time menggunakan Python, OpenCV, dan Flask.',
            longDescription: 'Sistem presensi modern yang memanfaatkan teknologi Computer Vision untuk mendeteksi dan mengenali wajah secara otomatis via webcam. Sistem ini mencatat jam kehadiran siswa/karyawan ke dalam database secara real-time, mendeteksi kecurangan, dan menyediakan panel kontrol admin yang mudah digunakan untuk memonitor kehadiran kelas.',
            techStack: ['Python', 'OpenCV', 'MediaPipe', 'Flask', 'SQLite', 'Firebase'],
            tools: ['VS Code', 'Git', 'CLI'],
            status: 'completed',
            repoUrl: 'https://github.com/rlfian/Facerecognation',
            demoUrl: '#',
            startDate: '2025-11-01',
            endDate: '2025-12-31',
            role: 'AI & Computer Vision Engineer',
            customTimeline: 'November - Desember 2025',
            team: 'Personal Project',
            highlights: ['Real-Time Face Recognition', 'Otomatisasi Database Presensi', 'Multi-Class Support'],
            category: 'AI & Machine Learning',
            features: [
                {
                    title: 'Fitur Utama AI',
                    items: [
                        '**Pengenalan Wajah Real-Time**: Deteksi wajah menggunakan webcam dan pencocokan embedding wajah dengan akurasi tinggi.',
                        '**Pencatatan Presensi Otomatis**: Kehadiran langsung tercatat ke basis data seketika saat wajah berhasil diverifikasi.',
                        '**Dukungan Multi-Kelas**: Pengelolaan absensi terpisah berdasarkan jadwal dan mata kuliah/kelas.'
                    ]
                },
                {
                    title: 'Dashboard Manajemen',
                    items: [
                        '**Panel Guru / Administrator**: Akses aman untuk memantau rekap absensi harian dan riwayat kehadiran.',
                        '**Pendaftaran Wajah Mudah**: Formulir pendaftaran siswa baru disertai pengambilan sampel foto langsung dari kamera.'
                    ]
                }
            ],
            installation: [
                {
                    title: 'Install Dependencies',
                    cmd: 'pip install -r requirements.txt',
                    type: 'code'
                },
                {
                    title: 'Jalankan Aplikasi',
                    cmd: 'python app.py',
                    type: 'code'
                }
            ],
            challengesAndSolutions: [
                {
                    problem: 'Variasi pencahayaan dan sudut kemiringan wajah sering menurunkan akurasi deteksi.',
                    solution: 'Menggunakan algoritma normalisasi kontras gambar dan alignment wajah berbasis landmark MediaPipe sebelum ekstraksi fitur.'
                }
            ]
        },
        {
            id: 'project-4',
            slug: 'kaskita-financial-management-app',
            title: 'KasKita - Fullstack Financial & Cash Management Platform',
            description: 'Platform pencatatan dan manajemen kas organisasi/pribadi full-stack dengan analitik keuangan, visualisasi cashflow, dan pelaporan terpadu.',
            longDescription: 'KasKita adalah platform full-stack modern yang dibangun untuk mengatasi tantangan pencatatan keuangan manual di kas kelas, kas organisasi santri, maupun manajemen kas pribadi. Platform ini dilengkapi dashboard analitik, pencatatan pemasukan dan pengeluaran berkategori, serta pelaporan otomatis yang transparan.',
            techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Prisma', 'PostgreSQL'],
            tools: ['VS Code', 'Postman', 'Git'],
            status: 'completed',
            repoUrl: 'https://github.com/rlfian',
            demoUrl: '#',
            startDate: '2026-06-01',
            role: 'Full Stack Developer',
            customTimeline: 'Juni 2026',
            team: 'Personal Project',
            highlights: ['Dashboard Analitik Cashflow', 'Manajemen Transaksi Multi-Kategori', 'Ekspor Laporan Keuangan'],
            category: 'Full Stack Development',
            features: [
                {
                    title: 'Fitur Keuangan',
                    items: [
                        '**Pelacakan Arus Kas**: Visualisasi grafik pemasukan, pengeluaran, dan saldo kas secara real-time.',
                        '**Kategorisasi Transaksi**: Pengelompokan pengeluaran (operasional, perlengkapan, konsumsi, dll.) untuk transparansi penuh.',
                        '**Penyusunan Anggaran**: Fitur penetapan target anggaran bulanan untuk mengontrol pengeluaran kas.'
                    ]
                },
                {
                    title: 'Performa & Keamanan',
                    items: [
                        '**Arsitektur Modern**: Dibangun menggunakan Next.js App Router dan Tailwind CSS untuk antarmuka yang cepat dan responsif.',
                        '**Database Terstruktur**: Validasi skema ketat menggunakan Zod dan ORM Prisma untuk integritas data finansial.'
                    ]
                }
            ],
            installation: [
                {
                    title: 'Instalasi & Menjalankan',
                    cmd: 'npm install && npm run dev',
                    type: 'code'
                }
            ],
            challengesAndSolutions: [
                {
                    problem: 'Memastikan sinkronisasi data transaksi yang konsisten dan rendering grafik keuangan yang ringan.',
                    solution: 'Mengoptimalkan query database dengan Prisma serta menggunakan state management reaktif untuk update instan tanpa reload halaman.'
                }
            ]
        },
        {
            id: 'project-5',
            slug: 'sistem-perpustakaan-qr-code',
            title: 'Sistem Informasi Perpustakaan Berbasis QR Code',
            description: 'Aplikasi manajemen perpustakaan modern dengan fitur pemindaian kartu anggota berbasis QR Code untuk sirkulasi buku cepat.',
            longDescription: 'Sistem informasi perpustakaan yang mengintegrasikan pemindaian QR Code pada kartu anggota dan label buku untuk mempercepat proses peminjaman dan pengembalian buku. Sistem ini memantau stok inventaris buku, mencatat batas waktu peminjaman, serta menghitung denda keterlambatan secara otomatis.',
            techStack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript', 'HTML5 QR Scanner'],
            tools: ['VS Code', 'Git', 'XAMPP'],
            status: 'completed',
            repoUrl: 'https://github.com/rlfian',
            demoUrl: '#',
            startDate: '2026-01-01',
            endDate: '2026-05-31',
            role: 'Backend & System Developer',
            customTimeline: 'Januari - Mei 2026',
            team: 'Academic Project',
            highlights: ['QR Code Fast Scanning', 'Otomatisasi Hitung Denda', 'Katalog Buku Terpadu'],
            category: 'Web Application',
            features: [
                {
                    title: 'Sirkulasi & Katalog',
                    items: [
                        '**Scan QR Code Instan**: Peminjaman dan pengembalian buku kilat tanpa input manual nomor buku atau identitas anggota.',
                        '**Manajemen Denda Otomatis**: Perhitungan denda keterlambatan berbasis selisih hari pengembalian.',
                        '**Katalogisasi Buku Lengkap**: Klasifikasi buku berdasarkan kategori, pengarang, penerbit, dan nomor rak penyimpanan.'
                    ]
                }
            ],
            installation: [
                {
                    title: 'Setup & Jalankan',
                    cmd: 'Clone repositori, import database MySQL, sesuaikan konfigurasi file .env, lalu jalankan melalui server lokal.',
                    type: 'text'
                }
            ],
            challengesAndSolutions: [
                {
                    problem: 'Keterlambatan pembacaan kamera saat memindai kode QR beresolusi rendah.',
                    solution: 'Mengoptimalkan library HTML5 QR Scanner dengan resolusi target adaptive dan feedback visual instan saat deteksi berhasil.'
                }
            ]
        },
        {
            id: 'project-6',
            slug: 'sylcom-ui-ux-design-system',
            title: 'Sylcom - Mobile UI/UX Design System',
            description: 'Desain antarmuka pengguna (UI/UX) aplikasi mobile modern dengan design system terstruktur, clean layout, dan prototipe interaktif.',
            longDescription: 'Sylcom adalah rancangan desain antarmuka aplikasi mobile lengkap yang mengusung prinsip-prinsip UI/UX modern, hierarki visual yang tegas, dan kemudahan navigasi. Proyek ini mencakup wireframing, penetapan palet warna, tipografi, komponen desain reusable, hingga high-fidelity prototype interaktif.',
            techStack: ['Figma', 'Adobe Illustrator', 'UI/UX Design', 'Wireframing', 'Prototyping'],
            tools: ['Figma', 'Adobe Illustrator', 'Photoshop'],
            status: 'completed',
            repoUrl: 'https://github.com/rlfian',
            demoUrl: '#',
            startDate: '2025-09-01',
            role: 'UI/UX Designer',
            customTimeline: 'September - Oktober 2025',
            team: 'Personal Design Project',
            highlights: ['Component-Based Design System', 'High-Fidelity Mobile Flows', 'User-Centric Architecture'],
            category: 'UI/UX Design',
            features: [
                {
                    title: 'Eksplorasi Desain',
                    items: [
                        '**Design System Terstruktur**: Pembuatan variasi tombol, input fields, cards, modal dialog, dan icon pack seragam.',
                        '**Alur Pengguna Intuitif**: Perancangan alur onboarding, penjelajahan konten, interaksi formulir, hingga konfirmasi aksi.',
                        '**Konsistensi Visual**: Skema warna modern yang ramah mata dan memenuhi standar kontras aksesibilitas WCAG.'
                    ]
                }
            ],
            installation: [
                {
                    title: 'Akses File Desain',
                    cmd: 'Aset desain resolusi tinggi tersedia dalam folder Sylcom dan siap diuji melalui prototipe interaktif.',
                    type: 'text'
                }
            ],
            challengesAndSolutions: [
                {
                    problem: 'Menjaga konsistensi komponen di seluruh 15+ screen mobile frame yang berbeda.',
                    solution: 'Menggunakan master components dan auto-layout di Figma sehingga setiap perubahan properti otomatis tersinkronisasi di seluruh layar.'
                }
            ]
        },
        {
            id: 'project-7',
            slug: 'trtc-creative-media-landing-page',
            title: 'TRTC Creative Media Landing Page',
            description: 'Landing page modern dan responsif untuk agensi media kreatif digital dengan animasi transisi yang mulus dan performa teroptimasi.',
            longDescription: 'Website profil perusahaan untuk agensi media digital dan kreatif TRTC. Menampilkan showcase portofolio karya kreatif, paket penawaran layanan, profil tim, testimoni klien, dan integrasi formulir penawaran kerja sama yang responsif di seluruh perangkat.',
            techStack: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
            tools: ['VS Code', 'Git'],
            status: 'completed',
            repoUrl: 'https://github.com/rlfian',
            demoUrl: '#',
            startDate: '2025-11-01',
            endDate: '2025-12-15',
            role: 'Frontend Developer',
            customTimeline: 'November - Desember 2025',
            team: 'TRTC Project',
            highlights: ['Fluid Micro-interactions', 'Modern Agency Aesthetic', 'Optimized SEO & Performance'],
            category: 'Web Application',
            features: [
                {
                    title: 'Fitur Utama',
                    items: [
                        '**Desain Visual Agensi Elegan**: Tipografi berani, dark theme modern, dan animasi scrolling halus.',
                        '**Showcase Portofolio Interaktif**: Menampilkan karya video, desain grafis, dan kampanye digital agensi.',
                        '**Formulir Kontak Cepat**: Memudahkan klien potensial mengirim brief proyek secara langsung.'
                    ]
                }
            ],
            installation: [
                {
                    title: 'Jalankan Project',
                    cmd: 'npm install && npm run dev',
                    type: 'code'
                }
            ],
            challengesAndSolutions: [
                {
                    problem: 'Menyeimbangkan visual dinamis dengan kecepatan load halaman awal.',
                    solution: 'Menerapkan lazy-loading gambar, optimasi aset webp, dan code-splitting Next.js untuk menjaga performa skor Lighthouse tetap prima.'
                }
            ]
        },
        {
            id: 'project-8',
            slug: 'artikel-app-cpp',
            title: 'Manajemen Artikel Lengkap (Console C++)',
            description: 'Aplikasi desktop console berbasis C++ untuk manajemen dan indexing artikel dengan algoritma struktur data pencarian dan pengurutan efisien.',
            longDescription: 'Program aplikasi berbasis C++ yang dirancang untuk mengelola repositori artikel teks dengan efisiensi tinggi pada lingkungan console. Mengimplementasikan struktur data dinamis, algoritma sorting (Merge/Quick Sort), serta pencarian kata kunci dengan pemrosesan file teks terstruktur.',
            techStack: ['C++', 'Data Structures', 'Algorithms', 'File Handling'],
            tools: ['MinGW', 'VS Code', 'CLI'],
            status: 'completed',
            repoUrl: 'https://github.com/rlfian/Belajar-C-',
            demoUrl: '#',
            startDate: '2025-05-01',
            endDate: '2025-06-20',
            role: 'C++ Programmer',
            customTimeline: 'Mei - Juni 2025',
            team: 'Academic Project',
            highlights: ['Algoritma Sorting & Searching', 'Persistent File Storage', 'Optimal Memory Management'],
            category: 'Desktop & Algorithms',
            features: [
                {
                    title: 'Fitur Pemrograman',
                    items: [
                        '**Operasi CRUD Artikel**: Membuat, membaca, memperbarui, dan menghapus artikel dengan persistensi file.',
                        '**Pengurutan Dinamis**: Mengurutkan artikel berdasarkan judul, tanggal terbit, atau kata kunci pencarian.',
                        '**Efisiensi Memori**: Penggunaan pointer dan alokasi memori dinamis secara aman tanpa memory leaks.'
                    ]
                }
            ],
            installation: [
                {
                    title: 'Kompilasi & Eksekusi',
                    cmd: 'g++ ManajemenArtikelLengkap.cpp -o artikel_app && ./artikel_app',
                    type: 'code'
                }
            ],
            challengesAndSolutions: [
                {
                    problem: 'Penanganan input teks panjang dan karakter khusus pada antarmuka command line.',
                    solution: 'Menggunakan buffer input aman dengan std::getline serta validasi regex untuk sanitasi data sebelum disimpan ke disk.'
                }
            ]
        }
    ],
    experiences: [
        {
            id: 'exp-cssmora',
            company: 'CSSMoRA UIN Sunan Gunung Djati Bandung',
            position: 'Sekretaris Umum (Secretary General)',
            description: 'Memimpin kesekretariatan organisasi santri penerima Beasiswa Kementerian Agama RI (CSSMoRA) tingkat universitas periode 2026/2027. Mengelola tata kelola birokrasi, korespondensi resmi, legalitas SK, dan koordinasi 4 departemen strategis.',
            responsibilities: [
                'Memimpin pengelolaan administrasi resmi, surat masuk, surat keluar, dan inventarisasi dokumen organisasi.',
                'Menyusun dan mengesahkan Surat Keputusan (SK) kepengurusan, pedoman organisasi, dan notulensi musyawarah kerja.',
                'Menginisiasi digitalisasi pengarsipan surat menyurat untuk mempercepat aksesibilitas berkas kepengurusan.',
                'Mengoordinasikan komunikasi lintas pengurus harian dan empat departemen demi kelancaran program kerja tahunan.'
            ],
            skills: ['Manajemen Organisasi', 'Administrasi Digital', 'Public Speaking', 'Kepemimpinan', 'Problem Solving'],
            startDate: '2026-06-01',
            isOngoing: true,
            location: 'Bandung, Jawa Barat, Indonesia',
            type: 'volunteer',
            logoBg: '#10b981',
            link: 'https://www.cssmorauinsgd.com',
            externalLink: 'https://www.cssmorauinsgd.com',
            galleryImages: ['/journey/cssmora1.webp', '/journey/cssmora2.webp']
        },
        {
            id: 'exp-kpu',
            company: 'Komisi Pemilihan Umum (KPU) Kota Bogor',
            position: 'Web Developer Intern',
            description: 'Melaksanakan Praktik Kerja Industri (Prakerin) sebagai pengembang web. Merancang dan membangun aplikasi web manajemen dan arsip surat (ErcycleIT) untuk mempercepat disposisi dan dokumentasi surat resmi KPU Kota Bogor.',
            responsibilities: [
                'Menganalisis kebutuhan proses bisnis pengarsipan surat masuk dan disposisi antar bagian di lingkungan KPU Kota Bogor.',
                'Merancang skema database relasional MySQL (db_surat) dengan relasi multi-tabel terindeks.',
                'Mengembangkan backend menggunakan PHP native terstruktur serta frontend responsif berbasis Bootstrap.',
                'Mengimplementasikan fitur otomatisasi penomoran surat agenda dan modul hak akses multi-bagian.',
                'Melakukan testing fungsional, pelatihan staf pengguna sistem, dan menyusun laporan teknis akhir.'
            ],
            skills: ['PHP', 'MySQL', 'Web Development', 'Database Design', 'Bootstrap', 'System Documentation'],
            startDate: '2023-08-01',
            endDate: '2023-10-31',
            isOngoing: false,
            location: 'Kota Bogor, Jawa Barat, Indonesia',
            type: 'internship',
            logoBg: '#dc2626',
            link: 'https://kotabogor.kpu.go.id',
            externalLink: 'https://kotabogor.kpu.go.id',
            galleryImages: ['/journey/kpu1.webp', '/journey/kpu2.webp']
        },
        {
            id: 'exp-pbsb',
            company: 'Kementerian Agama RI & UIN SGD',
            position: 'PBSB Scholar (Teknik Informatika)',
            description: 'Penerima Beasiswa Penuh Program Beasiswa Santri Berprestasi (PBSB) dari Kementerian Agama Republik Indonesia untuk menempuh studi S1 Teknik Informatika di Fakultas Sains dan Teknologi UIN Sunan Gunung Djati Bandung.',
            responsibilities: [
                'Menempuh studi akademik S1 Teknik Informatika dengan fokus keilmuan Rekayasa Perangkat Lunak dan Kecerdasan Buatan.',
                'Mengembangkan kompetensi teknis melalui pelatihan industri (Machine Learning & SQL Dicoding) dan sertifikasi kompetensi BNSP.',
                'Aktif berkontribusi dalam kegiatan kepesantrenan, pengabdian masyarakat, dan penguatan nilai kepemimpinan santri.'
            ],
            skills: ['Computer Science', 'Academic Research', 'Community Leadership', 'Islamic Studies'],
            startDate: '2024-08-01',
            isOngoing: true,
            location: 'Bandung, Jawa Barat, Indonesia',
            type: 'apprenticeship',
            logoBg: '#3b82f6',
            galleryImages: ['/journey/pbsb1.webp']
        },
        {
            id: 'exp-design',
            company: 'Creative Media & Freelance Design',
            position: 'Graphic Designer & UI/UX Designer',
            description: 'Mengerjakan proyek desain grafis, visual identity, branding sayembara nasional (20th PBSB Vision Future), dan perancangan prototipe antarmuka mobile application di Figma.',
            responsibilities: [
                'Merancang identitas visual, logo resmi, dan materi kampanye digital untuk kegiatan Beasiswa Santri Berprestasi.',
                'Mendesain UI/UX Design System mobile application (Sylcom) dengan 15+ frame alur interaksi terstandarisasi di Figma.',
                'Membuat materi visual publikasi sosial media dan branding agensi TRTC Creative Media.'
            ],
            skills: ['Figma', 'UI/UX Design', 'Adobe Illustrator', 'Photoshop', 'Visual Branding'],
            startDate: '2024-01-01',
            isOngoing: true,
            location: 'Indonesia',
            type: 'freelance',
            logoBg: '#8b5cf6',
            galleryImages: ['/project/sylcom1.webp']
        }
    ],
    education: [
        {
            id: 'edu-1',
            institution: 'UIN Sunan Gunung Djati Bandung',
            degree: 'Sarjana Komputer (S.Kom) - In Progress',
            major: 'Teknik Informatika (Fakultas Sains dan Teknologi)',
            startDate: '2024',
            isOngoing: true,
            gpa: '3.80+',
            activities: [
                'Sekretaris Umum CSSMoRA UIN SGD Periode 2026/2027 (NIA: C142417)',
                'Awardee Program Beasiswa Santri Berprestasi (PBSB) Kemenag RI',
                'Fokus Riset: Web Application Development, Machine Learning, Computer Vision'
            ],
            achievements: [
                'Penerima Beasiswa PBSB Kementerian Agama Republik Indonesia',
                'Kelulusan Kelas Dicoding: Machine Learning, SQL, & Self-Development'
            ]
        },
        {
            id: 'edu-2',
            institution: 'SMKS Informatika Utama',
            degree: 'Sekolah Menengah Kejuruan (SMK)',
            major: 'Rekayasa Perangkat Lunak (Software Engineering / RPL)',
            startDate: '2021',
            endDate: '2024',
            isOngoing: false,
            activities: [
                'Lulus Sertifikasi Kompetensi Profesi BNSP Junior Web Developer',
                'Praktik Kerja Industri (Prakerin) di KPU Kota Bogor sebagai Web Developer',
                'Pengembangan Aplikasi Web Basis Data & Struktur Algoritma'
            ],
            achievements: [
                'Sertifikat Kompetensi BNSP Junior Web Developer (2024)',
                'Berhasil merancang & mengimplementasikan aplikasi arsip surat dinas KPU Kota Bogor'
            ]
        },
        {
            id: 'edu-3',
            institution: 'Pondok Pesantren Tahfizh Entrepreneur Thursina (Bogor)',
            degree: 'Program Pesantren & Tahfidz',
            major: 'Tahfidh Al-Qur\\'an & Karakter Entrepreneurship',
            startDate: '2021',
            endDate: '2024',
            isOngoing: false,
            activities: [
                'Menghafal Al-Qur\\'an dan pembinaan akhlak serta kemandirian santri',
                'Pelatihan dasar kepemimpinan dan kewirausahaan santri'
            ],
            achievements: [
                'Lulus Ujian Syahadah Tahfidh Al-Qur\\'an'
            ]
        }
    ],
    achievements: [
        {
            id: 'ach-1',
            title: 'Sertifikasi Kompetensi Junior Web Developer',
            issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
            date: '2024-05-15',
            category: 'certification',
            description: 'Sertifikasi kompetensi kerja standar nasional dari BNSP membuktikan kecakapan profesional dalam pengembangan web, perancangan database, implementasi antarmuka, dan arsitektur sistem.',
            tags: ['BNSP', 'Web Development', 'Professional Certification']
        },
        {
            id: 'ach-2',
            title: 'Belajar Machine Learning untuk Pemula',
            issuer: 'Dicoding Indonesia',
            date: '2026-09-10',
            credentialId: 'N9ZO0419YXG5',
            credentialUrl: 'https://www.dicoding.com/certificates/N9ZO0419YXG5',
            category: 'certification',
            description: 'Kelulusan program machine learning profesional: supervised learning, klasifikasi data, computer vision dasar, image classification dengan TensorFlow & Keras, dan evaluasi performa model.',
            tags: ['Machine Learning', 'TensorFlow', 'Dicoding', 'Python']
        },
        {
            id: 'ach-3',
            title: 'Belajar Dasar Structured Query Language (SQL)',
            issuer: 'Dicoding Indonesia',
            date: '2026-09-07',
            credentialId: 'L4PQW6QV4PO1',
            credentialUrl: 'https://www.dicoding.com/certificates/L4PQW6QV4PO1',
            category: 'certification',
            description: 'Penguasaan database relasional: DDL, DML, agregasi data, query join antar-tabel, indexing, subqueries, dan perancangan relasi database efisien.',
            tags: ['SQL', 'Database', 'RDBMS', 'Dicoding']
        },
        {
            id: 'ach-4',
            title: 'Belajar Strategi Pengembangan Diri',
            issuer: 'Dicoding Indonesia',
            date: '2026-09-08',
            credentialId: 'NVP7W9VLRZR0',
            credentialUrl: 'https://www.dicoding.com/certificates/NVP7W9VLRZR0',
            category: 'certification',
            description: 'Kompetensi soft-skill profesional meliputi komunikasi strategis, manajemen prioritas, adaptabilitas kerja tim, dan growth mindset.',
            tags: ['Personal Growth', 'Communication', 'Dicoding']
        },
        {
            id: 'ach-5',
            title: 'English Proficiency Test (Score: 483)',
            issuer: 'Language Center Kediri',
            date: '2024-02-29',
            category: 'certification',
            description: 'Sertifikat kompetensi kecakapan bahasa Inggris standar mencakup Listening Comprehension, Structure & Written Expression, dan Reading Comprehension.',
            tags: ['English', 'EPT', 'Language Proficiency']
        },
        {
            id: 'ach-6',
            title: 'Syahadah Tahfidh Al-Qur\\'an',
            issuer: 'Pondok Pesantren Tahfizh Entrepreneur Thursina',
            date: '2024-06-01',
            category: 'recognition',
            description: 'Penghargaan dan kelulusan syahadah tahfidz Al-Qur\\'an serta pembinaan kepemimpinan moralitas santri berprestasi.',
            tags: ['Tahfidz', 'Santri', 'Honor']
        }
    ],
    techStack: [
        { name: 'PHP', icon: 'Code2', category: 'language' },
        { name: 'JavaScript', icon: 'Code2', category: 'language' },
        { name: 'TypeScript', icon: 'Code2', category: 'language' },
        { name: 'Python', icon: 'Code2', category: 'language' },
        { name: 'C++', icon: 'Code2', category: 'language' },
        { name: 'HTML5 / CSS3', icon: 'Globe', category: 'language' },
        { name: 'Next.js', icon: 'Globe', category: 'framework' },
        { name: 'React', icon: 'Globe', category: 'library' },
        { name: 'Tailwind CSS', icon: 'Globe', category: 'framework' },
        { name: 'Bootstrap', icon: 'Globe', category: 'framework' },
        { name: 'Flask', icon: 'Cpu', category: 'framework' },
        { name: 'OpenCV', icon: 'Brain', category: 'library' },
        { name: 'MySQL', icon: 'Database', category: 'database' },
        { name: 'PostgreSQL', icon: 'Database', category: 'database' },
        { name: 'Git & GitHub', icon: 'GitBranch', category: 'tool' },
        { name: 'Figma', icon: 'Layers', category: 'tool' },
        { name: 'Adobe Illustrator', icon: 'Layers', category: 'tool' },
    ],
    hardSkills: [
        { name: 'Web Development (Full Stack)', level: 'advanced', category: 'frontend', description: 'Pengembangan web responsif dengan PHP, JavaScript, Next.js, React, Tailwind CSS, dan Bootstrap.' },
        { name: 'Database Architecture & SQL', level: 'advanced', category: 'database', description: 'Perancangan skema relasional, optimasi query SQL, normalisasi data, dan indexing MySQL/PostgreSQL.' },
        { name: 'Computer Vision & AI', level: 'intermediate', category: 'ai', description: 'Implementasi deteksi dan pengenalan wajah real-time dengan OpenCV, MediaPipe, dan Python Flask.' },
        { name: 'C++ & Data Structures', level: 'intermediate', category: 'software', description: 'Pemrograman struktural, alokasi memori pointer, linked list, serta algoritma sorting & searching.' },
        { name: 'UI/UX & Graphic Design', level: 'advanced', category: 'other', description: 'Perancangan wireframe, mobile design system di Figma, branding identitas, dan grafis di Adobe Illustrator.' }
    ],
    softSkills: [
        { name: 'Kepemimpinan Organisasi', description: 'Berpengalaman memimpin tata kelola kesekretariatan dan koordinasi tim organisasi tingkat universitas.' },
        { name: 'Manajemen Administrasi & Arsip', description: 'Kemampuan menyusun dokumen formal, Surat Keputusan, notulensi, dan digitalisasi arsip korespondensi.' },
        { name: 'Komunikasi Publik & Presentasi', description: 'Percaya diri berbicara di depan publik, memfasilitasi diskusi, dan menyampaikan gagasan teknis secara lugas.' },
        { name: 'Kerja Sama Tim & Adaptabilitas', description: 'Cepat beradaptasi dengan lingkungan baru, kolaboratif, disiplin, dan memiliki integritas tinggi.' }
    ],
    tools: [
        { name: 'VS Code', icon: 'code', category: 'ide' },
        { name: 'Figma', icon: 'figma', category: 'design' },
        { name: 'Adobe Illustrator', icon: 'pen-tool', category: 'design' },
        { name: 'Adobe Photoshop', icon: 'image', category: 'design' },
        { name: 'Git & GitHub', icon: 'git-branch', category: 'devops' },
        { name: 'XAMPP & phpMyAdmin', icon: 'server', category: 'productivity' },
        { name: 'Postman', icon: 'send', category: 'devops' }
    ],
    faqs: [
        {
            question: 'Apa fokus utama keahlian Rio Alfian?',
            answer: 'Saya berfokus pada pengembangan aplikasi web modern (PHP, JavaScript, Next.js), sistem Computer Vision berbasis Python & OpenCV, perancangan basis data relasional (SQL), serta kepemimpinan kesekretariatan organisasi digital.'
        },
        {
            question: 'Apakah Rio tersedia untuk proyek freelance atau magang?',
            answer: 'Tentu saja! Saya sangat terbuka untuk kesempatan freelance, kerja praktik, magang, maupun proyek kolaborasi pengembangan web dan solusi teknologi cerdas.'
        },
        {
            question: 'Apa latar belakang pendidikan dan beasiswa Rio?',
            answer: 'Saya menempuh studi S1 Teknik Informatika di UIN Sunan Gunung Djati Bandung sebagai Awardee Program Beasiswa Santri Berprestasi (PBSB) Kementerian Agama RI, setelah menyelesaikan pendidikan di SMKS Informatika Utama (Rekayasa Perangkat Lunak).'
        },
        {
            question: 'Bagaimana cara menghubungi Rio untuk kerja sama?',
            answer: 'Anda dapat menghubungi saya langsung melalui email di rlfiann26@gmail.com atau WhatsApp di +6285174351599. Saya akan merespons dalam waktu 24 jam.'
        }
    ],
    blogs: [
        {
            id: 'blog-1',
            slug: 'membangun-sistem-arsip-digital-kpu',
            title: 'Membangun Sistem Arsip Surat Digital: Pengalaman Nyata di KPU Kota Bogor',
            excerpt: 'Bagaimana otomatisasi nomor surat dan tata kelola basis data relasional mempercepat birokrasi arsip pemerintahan daerah.',
            content: 'Selama melaksanakan praktik kerja industri di KPU Kota Bogor, salah satu tantangan terbesar yang dihadapi adalah proses pencatatan surat manual yang rawan penomoran ganda dan lambatnya pencarian arsip fisik. Melalui pengembangan ErcycleIT dengan PHP dan MySQL, kami merancang skema database yang otomatis menghasilkan nomor surat terstruktur berdasarkan kode divisi...',
            image: '/project/ercycleit1.webp',
            date: '2026-04-10',
            category: 'software-development',
            tags: ['PHP', 'MySQL', 'Web Development', 'GovTech'],
            author: { name: 'Rio Alfian', avatar: '/about/rio-alfian.webp' },
            readTime: '5 min read'
        },
        {
            id: 'blog-2',
            slug: 'computer-vision-absensi-wajah-realtime',
            title: 'Eksplorasi Computer Vision: Otomatisasi Absensi Wajah dengan OpenCV dan Flask',
            excerpt: 'Langkah praktis menerapkan pengenalan wajah real-time melalui webcam untuk sistem presensi cerdas bebas kecurangan.',
            content: 'Computer vision memungkinkan mesin memahami konteks visual dunia nyata. Dalam proyek Intelligent Face Recognition Attendance System, kami mengintegrasikan deteksi landmark wajah dengan OpenCV untuk memverifikasi identitas pengguna secara instan dan mencatat kehadiran otomatis ke database...',
            image: '/project/facerecognition1.webp',
            date: '2026-03-15',
            category: 'applied-ai',
            tags: ['Python', 'OpenCV', 'Computer Vision', 'Flask'],
            author: { name: 'Rio Alfian', avatar: '/about/rio-alfian.webp' },
            readTime: '6 min read'
        },
        {
            id: 'blog-3',
            slug: 'kalkulator-faraidh-siwaris',
            title: 'Digitalisasi Hukum Waris Islam: Membangun Logika Algoritma SiWaris',
            excerpt: 'Menerjemahkan aturan pembagian waris Islam (Faraidh) yang kompleks menjadi algoritma komputasi yang transparan bagi umat.',
            content: 'Pembagian waris Islam memiliki aturan matematis yang sangat terperinci mengenai siapa saja yang berhak menerima bagian dan berapa porsi yang diperoleh. SiWaris hadir mempermudah masyarakat dengan memprogram aturan hijab, ashabah, serta penyeimbangan Awal dan Radd ke dalam logika JavaScript yang mudah digunakan...',
            image: '/project/siwaris2.webp',
            date: '2026-02-20',
            category: 'software-development',
            tags: ['JavaScript', 'Islamic Tech', 'Algorithms'],
            author: { name: 'Rio Alfian', avatar: '/about/rio-alfian.webp' },
            readTime: '4 min read'
        }
    ],
    gallery: [
        {
            id: 'gal-1',
            title: 'Rio Alfian - S1 Teknik Informatika',
            description: 'Foto profil profesional Rio Alfian, Mahasiswa Teknik Informatika UIN Sunan Gunung Djati Bandung.',
            date: '2026-05-10',
            type: 'image',
            url: '/gallery/rio-portrait-1.webp',
            category: 'portrait'
        },
        {
            id: 'gal-2',
            title: 'Aktivitas Kampus & Organisasi',
            description: 'Dokumentasi kegiatan dan koordinasi kesekretariatan CSSMoRA UIN SGD.',
            date: '2026-06-15',
            type: 'image',
            url: '/gallery/rio-activity-4.webp',
            category: 'activity'
        },
        {
            id: 'gal-3',
            title: 'CSSMoRA UIN Sunan Gunung Djati',
            description: 'Identitas resmi Community of Santri Scholars of Ministry of Religious Affairs UIN Bandung.',
            date: '2026-06-23',
            type: 'image',
            url: '/gallery/cssmora-uinsgd.webp',
            category: 'organization'
        },
        {
            id: 'gal-4',
            title: 'Desain Logo 20th PBSB Vision Future',
            description: 'Karya desain grafis sayembara nasional identitas 20 tahun Beasiswa Santri Berprestasi Kemenag RI.',
            date: '2024-08-10',
            type: 'image',
            url: '/gallery/pbsb-vision-future.webp',
            category: 'design'
        },
        {
            id: 'gal-5',
            title: 'Dashboard Arsip Surat KPU Kota Bogor',
            description: 'Antarmuka aplikasi ErcycleIT yang dikembangkan saat magang di KPU Kota Bogor.',
            date: '2023-10-15',
            type: 'image',
            url: '/gallery/kpu-bogor-project.webp',
            category: 'project'
        },
        {
            id: 'gal-6',
            title: 'Face Recognition Attendance System',
            description: 'Sistem absensi cerdas berbasis Computer Vision real-time menggunakan OpenCV.',
            date: '2025-12-10',
            type: 'image',
            url: '/gallery/face-ai-system.webp',
            category: 'project'
        },
        {
            id: 'gal-7',
            title: 'KasKita FinTech Platform',
            description: 'Aplikasi pencatatan keuangan dan kas organisasi modern berbasis Next.js.',
            date: '2026-06-25',
            type: 'image',
            url: '/gallery/kaskita-fintech.webp',
            category: 'project'
        },
        {
            id: 'gal-8',
            title: 'Sylcom Mobile UI/UX Design',
            description: 'Desain antarmuka mobile application di Figma dengan design system terstruktur.',
            date: '2025-10-01',
            type: 'image',
            url: '/gallery/sylcom-design.webp',
            category: 'design'
        }
    ]
};
`;

fs.writeFileSync('src/data/portfolio.ts', portfolioTsContent, 'utf8');
console.log('src/data/portfolio.ts written successfully!');
