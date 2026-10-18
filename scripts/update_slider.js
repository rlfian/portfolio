const fs = require('fs');
const file = 'src/components/ui/argent-loop-infinite-slider.tsx';
let c = fs.readFileSync(file, 'utf8');

const replacement = `const PROJECT_DATA: ProjectData[] = [
  {
    title: "SiWaris - Solusi Pembagian Waris",
    image: "/project/siwaris2.webp",
    category: "Islamic Legal Tech",
    year: "2026",
    description: "Kalkulator dan sistem pembagian hak waris syariat Islam interaktif.",
    slug: "siwaris-aplikasi-pembagian-waris"
  },
  {
    title: "ErcycleIT - Sistem Arsip Surat KPU",
    image: "/project/ercycleit1.webp",
    category: "Web Application",
    year: "2023",
    description: "Sistem manajemen dan pengarsipan surat masuk & keluar KPU Kota Bogor.",
    slug: "ercycleit-sistem-arsip-surat-kpu"
  },
  {
    title: "Face Recognition Attendance",
    image: "/project/facerecognition1.webp",
    category: "AI & Computer Vision",
    year: "2025",
    description: "Sistem absensi cerdas berbasis Computer Vision & OpenCV real-time.",
    slug: "face-recognition-attendance-system"
  },
  {
    title: "KasKita Financial Management",
    image: "/project/kaskita1.webp",
    category: "FinTech & Fullstack",
    year: "2026",
    description: "Platform pencatatan keuangan dan manajemen kas modern.",
    slug: "kaskita-financial-management-app"
  },
  {
    title: "Sistem Perpustakaan QR Code",
    image: "/project/sistemperpustakaan1.webp",
    category: "Information System",
    year: "2026",
    description: "Sistem manajemen perpustakaan modern dengan scan kartu QR Code.",
    slug: "sistem-perpustakaan-qr-code"
  },
  {
    title: "Sylcom UI/UX Design System",
    image: "/project/sylcom1.webp",
    category: "UI/UX & Mobile Design",
    year: "2025",
    description: "Prototipe desain mobile modern dan design system terstruktur.",
    slug: "sylcom-ui-ux-design-system"
  }
];`;

c = c.replace(/const PROJECT_DATA: ProjectData\[\] = \[[\s\S]*?\];/m, replacement);
fs.writeFileSync(file, c);
console.log('PROJECT_DATA updated.');
