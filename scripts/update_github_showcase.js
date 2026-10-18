const fs = require('fs');
const file = 'src/components/ui/github-showcase.tsx';
let c = fs.readFileSync(file, 'utf8');

const replacement = `const PINNED_REPOS = [
  {
    name: "Siwaris",
    desc: "Aplikasi Solusi Pembagian Waris untuk Umat berbasis syariat Islam secara interaktif dan akurat.",
    stars: 5,
    forks: 1,
    lang: "JavaScript",
    url: "https://github.com/rlfian/Siwaris"
  },
  {
    name: "Facerecognation",
    desc: "Sistem Absensi Cerdas Berbasis Face Recognition dan Computer Vision real-time menggunakan OpenCV dan Flask.",
    stars: 4,
    forks: 1,
    lang: "Python",
    url: "https://github.com/rlfian/Facerecognation"
  },
  {
    name: "Dicoding-data-analysis-project",
    desc: "Proyek Analisis Data dan Machine Learning dengan visualisasi wawasan dan evaluasi model.",
    stars: 3,
    forks: 0,
    lang: "Jupyter Notebook",
    url: "https://github.com/rlfian/Dicoding-data-analysis-project"
  },
  {
    name: "Belajar-C-",
    desc: "Kumpulan algoritma, struktur data (Linked List, Searching, Sorting), dan pembelajaran C++ perkuliahan.",
    stars: 2,
    forks: 0,
    lang: "C++",
    url: "https://github.com/rlfian/Belajar-C-"
  },
  {
    name: "PAW-Pertemuan-7",
    desc: "Praktikum Pemrograman Aplikasi Web (PAW) modern dibangun dengan React dan Vite.",
    stars: 1,
    forks: 0,
    lang: "JavaScript",
    url: "https://github.com/rlfian/PAW-Pertemuan-7"
  },
  {
    name: "santriapp",
    desc: "Aplikasi portal dan sistem informasi santri untuk manajemen data dan kegiatan pesantren.",
    stars: 2,
    forks: 0,
    lang: "HTML",
    url: "https://github.com/rlfian/santriapp"
  }
];`;

c = c.replace(/const PINNED_REPOS = \[[\s\S]*?\];/m, replacement);
fs.writeFileSync(file, c);
console.log('PINNED_REPOS updated.');
