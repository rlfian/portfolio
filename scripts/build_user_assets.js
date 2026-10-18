const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const USER_BASE = 'C:/Users/Robby Hertansyah/Documents/Rio Alfian';
const DOWNLOADS_BASE = 'C:/Users/Robby Hertansyah/Downloads';
const PUBLIC_DIR = path.resolve('public');

async function cleanOldAssets() {
  console.log('Cleaning old template assets...');

  // 1. Clean public/about
  const aboutDir = path.join(PUBLIC_DIR, 'about');
  if (fs.existsSync(aboutDir)) {
    fs.readdirSync(aboutDir).forEach(f => {
      if (f.includes('arfazrll') || f.includes('Azril') || f.includes('Rio Alfian')) {
        fs.unlinkSync(path.join(aboutDir, f));
      }
    });
  }

  // 2. Clean public/project (except parallax dir for now)
  const projectDir = path.join(PUBLIC_DIR, 'project');
  if (fs.existsSync(projectDir)) {
    fs.readdirSync(projectDir).forEach(f => {
      const full = path.join(projectDir, f);
      if (fs.statSync(full).isFile()) {
        fs.unlinkSync(full);
      }
    });
  }

  // 3. Clean public/journey
  const journeyDir = path.join(PUBLIC_DIR, 'journey');
  if (fs.existsSync(journeyDir)) {
    fs.readdirSync(journeyDir).forEach(f => {
      fs.unlinkSync(path.join(journeyDir, f));
    });
  }

  // 4. Clean public/gallery
  const galleryDir = path.join(PUBLIC_DIR, 'gallery');
  if (fs.existsSync(galleryDir)) {
    fs.readdirSync(galleryDir).forEach(f => {
      fs.unlinkSync(path.join(galleryDir, f));
    });
  }

  console.log('Old assets cleaned.');
}

async function generateAboutAssets() {
  console.log('Generating about & avatar assets...');
  const aboutDir = path.join(PUBLIC_DIR, 'about');
  if (!fs.existsSync(aboutDir)) fs.mkdirSync(aboutDir, { recursive: true });

  // 1. High-res portrait for about & hero
  const dslrPath = path.join(USER_BASE, 'IMG_4623.JPG');
  if (fs.existsSync(dslrPath)) {
    await sharp(dslrPath)
      .resize(1200, 1600, { fit: 'cover', position: 'top' })
      .webp({ quality: 88 })
      .toFile(path.join(aboutDir, 'rio-alfian.webp'));

    await sharp(dslrPath)
      .resize(800, 800, { fit: 'cover', position: 'top' })
      .webp({ quality: 90 })
      .toFile(path.join(aboutDir, 'avatar.webp'));
  }

  // 2. Formal pas foto
  const pasPath = path.join(USER_BASE, 'BERKAS/pas.png');
  if (fs.existsSync(pasPath)) {
    await sharp(pasPath)
      .webp({ quality: 90 })
      .toFile(path.join(aboutDir, 'rio-alfian-formal.webp'));
  }

  console.log('About assets ready.');
}

async function generateProjectAssets() {
  console.log('Generating project screenshots & mockups...');
  const projectDir = path.join(PUBLIC_DIR, 'project');
  const parallaxDir = path.join(projectDir, 'parallax');
  if (!fs.existsSync(projectDir)) fs.mkdirSync(projectDir, { recursive: true });
  if (!fs.existsSync(parallaxDir)) fs.mkdirSync(parallaxDir, { recursive: true });

  // Helper to convert to webp
  async function convert(src, dest, width = 1920, height = 1080) {
    if (!fs.existsSync(src)) {
      console.warn('Missing source file:', src);
      return false;
    }
    await sharp(src)
      .resize(width, height, { fit: 'contain', background: { r: 15, g: 17, b: 23, alpha: 1 } })
      .webp({ quality: 85 })
      .toFile(dest);
    return true;
  }

  // 1. SiWaris
  const siwaris1 = path.join(USER_BASE, 'PROJECT/SiWaris (Solusi Pembagian Waris untuk Umat) V.1.2/SiWaris (Solusi Pembagian Waris untuk Umat) V.1.2/assets/timbangan.png');
  const siwaris2 = path.join(USER_BASE, 'PROJECT/SiWaris (Solusi Pembagian Waris untuk Umat) V.1.2/SiWaris (Solusi Pembagian Waris untuk Umat) V.1.2/assets/timbangan2.png');
  await convert(siwaris1, path.join(projectDir, 'siwaris1.webp'));
  await convert(siwaris2, path.join(projectDir, 'siwaris2.webp'));

  // 2. ErcycleIT (KPU Kota Bogor)
  const kpuBase = path.join(USER_BASE, 'PROJECT/ErcycleIT/img/screenshots');
  await convert(path.join(kpuBase, 'Dashoboard.png'), path.join(projectDir, 'ercycleit1.webp'));
  await convert(path.join(kpuBase, 'admin surat masuk.png'), path.join(projectDir, 'ercycleit2.webp'));
  await convert(path.join(kpuBase, 'admin surat keluar.png'), path.join(projectDir, 'ercycleit3.webp'));
  await convert(path.join(kpuBase, 'admin tambah bagian.png'), path.join(projectDir, 'ercycleit4.webp'));
  await convert(path.join(kpuBase, 'bagian ambil nomor surat.png'), path.join(projectDir, 'ercycleit5.webp'));

  // 3. Intelligent Face Recognition Attendance System
  const faceBase = path.join(USER_BASE, 'Codingan/Intelligent-Face-Recognition-Attendance-System-main/docs/images');
  await convert(path.join(faceBase, 'main_page.png'), path.join(projectDir, 'facerecognition1.webp'));
  await convert(path.join(faceBase, 'attendance.png'), path.join(projectDir, 'facerecognition2.webp'));
  await convert(path.join(faceBase, 'after_attendance.png'), path.join(projectDir, 'facerecognition3.webp'));
  await convert(path.join(faceBase, 'add_info.png'), path.join(projectDir, 'facerecognition4.webp'));
  await convert(path.join(faceBase, 'system_architecture_design.png'), path.join(projectDir, 'facerecognition5.webp'));

  // 4. KasKita Financial Management App
  const kasBase = path.join(USER_BASE, 'Codingan/KASKITA/tamplate');
  await convert(path.join(kasBase, 'Screenshot 2026-06-24 210430.png'), path.join(projectDir, 'kaskita1.webp'));
  await convert(path.join(kasBase, 'Screenshot 2026-06-24 210446.png'), path.join(projectDir, 'kaskita2.webp'));
  await convert(path.join(kasBase, 'Screenshot 2026-06-24 210532.png'), path.join(projectDir, 'kaskita3.webp'));
  await convert(path.join(kasBase, 'Screenshot 2026-06-25 021227.png'), path.join(projectDir, 'kaskita4.webp'));
  await convert(path.join(kasBase, 'Screenshot 2026-06-25 021402.png'), path.join(projectDir, 'kaskita5.webp'));

  // 5. Sistem Perpustakaan QR Code
  const perpusBase = path.join(USER_BASE, 'Codingan/sistem-perpustakaan-qr-code-main/screenshots');
  await convert(path.join(perpusBase, 'home.png'), path.join(projectDir, 'sistemperpustakaan1.webp'));

  // 6. Sylcom UI/UX Design System
  const sylcomBase = path.join(USER_BASE, 'Sylcom');
  await convert(path.join(sylcomBase, 'Frame 10.png'), path.join(projectDir, 'sylcom1.webp'), 1080, 1920);
  await convert(path.join(sylcomBase, 'Frame 11.png'), path.join(projectDir, 'sylcom2.webp'), 1080, 1920);
  await convert(path.join(sylcomBase, 'Frame 12.png'), path.join(projectDir, 'sylcom3.webp'), 1080, 1920);
  await convert(path.join(sylcomBase, 'Frame 13.png'), path.join(projectDir, 'sylcom4.webp'), 1080, 1920);
  await convert(path.join(sylcomBase, 'Frame 14.png'), path.join(projectDir, 'sylcom5.webp'), 1080, 1920);

  // 7. Parallax images (1 to 10)
  const parallaxSources = [
    path.join(kpuBase, 'Dashoboard.png'),
    path.join(faceBase, 'main_page.png'),
    path.join(kasBase, 'Screenshot 2026-06-24 210430.png'),
    path.join(sylcomBase, 'Frame 10.png'),
    path.join(perpusBase, 'home.png'),
    path.join(USER_BASE, 'Desain/Project/LOGO FIKS PBSB.png'),
    path.join(faceBase, 'attendance.png'),
    path.join(kasBase, 'Screenshot 2026-06-25 021402.png'),
    path.join(kpuBase, 'admin surat masuk.png'),
    siwaris2
  ];

  for (let i = 0; i < parallaxSources.length; i++) {
    const targetFile = path.join(parallaxDir, `image${i + 1}.webp`);
    await convert(parallaxSources[i], targetFile, 1200, 800);
  }

  console.log('Project assets ready.');
}

async function generateJourneyAssets() {
  console.log('Generating journey assets...');
  const journeyDir = path.join(PUBLIC_DIR, 'journey');
  if (!fs.existsSync(journeyDir)) fs.mkdirSync(journeyDir, { recursive: true });

  async function convert(src, dest, width = 800, height = 600) {
    if (!fs.existsSync(src)) return false;
    await sharp(src)
      .resize(width, height, { fit: 'cover' })
      .webp({ quality: 85 })
      .toFile(dest);
    return true;
  }

  // CSSMoRA UIN SGD
  await convert(path.join(DOWNLOADS_BASE, 'cssmorauin.jpg'), path.join(journeyDir, 'cssmora1.webp'));
  await convert(path.join(USER_BASE, 'BERKAS/WhatsApp Image 2024-06-23 at 5.26.00 PM.jpeg'), path.join(journeyDir, 'cssmora2.webp'));

  // KPU Kota Bogor
  await convert(path.join(USER_BASE, 'PROJECT/ErcycleIT/img/kpu.png'), path.join(journeyDir, 'kpu1.webp'));
  await convert(path.join(USER_BASE, 'PROJECT/ErcycleIT/img/screenshots/Dashoboard.png'), path.join(journeyDir, 'kpu2.webp'));

  // PBSB (Beasiswa Santri Berprestasi)
  await convert(path.join(USER_BASE, 'Desain/Project/LOGO FIKS PBSB.png'), path.join(journeyDir, 'pbsb1.webp'));

  // Pondok Pesantren Tahfizh Thursina
  await convert(path.join(USER_BASE, 'BERKAS/Majelis Qur\'an Ar Rahim Khafsah Fathimiyah_png.png'), path.join(journeyDir, 'santri1.webp'));

  console.log('Journey assets ready.');
}

async function generateGalleryAssets() {
  console.log('Generating gallery assets...');
  const galleryDir = path.join(PUBLIC_DIR, 'gallery');
  if (!fs.existsSync(galleryDir)) fs.mkdirSync(galleryDir, { recursive: true });

  const galleryItems = [
    { src: path.join(USER_BASE, 'IMG_4623.JPG'), name: 'rio-portrait-1.webp', w: 1200, h: 1600 },
    { src: path.join(USER_BASE, '20250327_231020.jpg'), name: 'rio-portrait-2.webp', w: 1200, h: 1600 },
    { src: path.join(USER_BASE, 'BERKAS/pas.png'), name: 'rio-pas-foto.webp', w: 600, h: 900 },
    { src: path.join(USER_BASE, 'BERKAS/WhatsApp Image 2024-05-31 at 5.42.56 PM.jpeg'), name: 'rio-activity-1.webp', w: 960, h: 1280 },
    { src: path.join(USER_BASE, 'BERKAS/WhatsApp Image 2024-06-08 at 5.04.14 PM.jpeg'), name: 'rio-activity-2.webp', w: 960, h: 1280 },
    { src: path.join(USER_BASE, 'BERKAS/WhatsApp Image 2024-06-13 at 12.29.44 AM.jpeg'), name: 'rio-activity-3.webp', w: 960, h: 1280 },
    { src: path.join(USER_BASE, 'BERKAS/WhatsApp Image 2024-06-23 at 5.26.00 PM.jpeg'), name: 'rio-activity-4.webp', w: 1200, h: 1600 },
    { src: path.join(USER_BASE, 'BERKAS/WhatsApp Image 2024-06-25 at 2.58.58 PM.jpeg'), name: 'rio-activity-5.webp', w: 800, h: 800 },
    { src: path.join(DOWNLOADS_BASE, 'cssmorauin.jpg'), name: 'cssmora-uinsgd.webp', w: 600, h: 600 },
    { src: path.join(USER_BASE, 'Desain/Project/LOGO FIKS PBSB.png'), name: 'pbsb-vision-future.webp', w: 1000, h: 1000 },
    { src: path.join(USER_BASE, 'PROJECT/ErcycleIT/img/screenshots/Dashoboard.png'), name: 'kpu-bogor-project.webp', w: 1600, h: 900 },
    { src: path.join(USER_BASE, 'Codingan/Intelligent-Face-Recognition-Attendance-System-main/docs/images/main_page.png'), name: 'face-ai-system.webp', w: 1600, h: 900 },
    { src: path.join(USER_BASE, 'Codingan/KASKITA/tamplate/Screenshot 2026-06-24 210430.png'), name: 'kaskita-fintech.webp', w: 1600, h: 900 },
    { src: path.join(USER_BASE, 'Sylcom/Frame 10.png'), name: 'sylcom-design.webp', w: 800, h: 1400 },
  ];

  for (const item of galleryItems) {
    if (fs.existsSync(item.src)) {
      await sharp(item.src)
        .resize(item.w, item.h, { fit: 'cover' })
        .webp({ quality: 85 })
        .toFile(path.join(galleryDir, item.name));
    }
  }

  console.log('Gallery assets ready.');
}

async function generateLanyardBadge() {
  console.log('Generating custom 3D Lanyard ID Badge for Rio Alfian...');
  const lanyardDir = path.join(PUBLIC_DIR, 'lanyard');
  if (!fs.existsSync(lanyardDir)) fs.mkdirSync(lanyardDir, { recursive: true });

  const width = 3750;
  const height = 4219;

  // Let's load Rio's photo for the badge
  const photoPath = path.join(USER_BASE, 'BERKAS/pas.png');
  let photoBuffer = null;
  if (fs.existsSync(photoPath)) {
    photoBuffer = await sharp(photoPath)
      .resize(1100, 1400, { fit: 'cover' })
      .toBuffer();
  }

  // Create an SVG badge artwork
  const svgBadge = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0a0c14" />
        <stop offset="50%" stop-color="#121624" />
        <stop offset="100%" stop-color="#07080d" />
      </linearGradient>
      <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#3b82f6" />
        <stop offset="50%" stop-color="#8b5cf6" />
        <stop offset="100%" stop-color="#ec4899" />
      </linearGradient>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#f59e0b" />
        <stop offset="100%" stop-color="#d97706" />
      </linearGradient>
    </defs>

    <!-- Background -->
    <rect width="${width}" height="${height}" fill="url(#bgGrad)" />

    <!-- Sleek Tech Grid Pattern -->
    <g stroke="rgba(255,255,255,0.04)" stroke-width="2">
      ${Array.from({ length: 30 }).map((_, i) => `<line x1="0" y1="${i * 150}" x2="${width}" y2="${i * 150}" />`).join('')}
      ${Array.from({ length: 25 }).map((_, i) => `<line x1="${i * 150}" y1="0" x2="${i * 150}" y2="${height}" />`).join('')}
    </g>

    <!-- Top Glow Accent Bar -->
    <rect x="0" y="0" width="${width}" height="40" fill="url(#accentGrad)" />

    <!-- Lanyard Hole Slot Guide -->
    <rect x="${width / 2 - 250}" y="180" width="500" height="90" rx="45" fill="#000000" stroke="rgba(255,255,255,0.2)" stroke-width="8" />

    <!-- Header Text -->
    <text x="${width / 2}" y="520" font-family="Arial, sans-serif" font-weight="900" font-size="110" fill="#ffffff" text-anchor="middle" letter-spacing="8">UIN SUNAN GUNUNG DJATI BANDUNG</text>
    <text x="${width / 2}" y="660" font-family="Arial, sans-serif" font-weight="600" font-size="75" fill="#94a3b8" text-anchor="middle" letter-spacing="12">FAKULTAS SAINS DAN TEKNOLOGI</text>
    <line x1="${width / 2 - 1200}" y1="740" x2="${width / 2 + 1200}" y2="740" stroke="url(#accentGrad)" stroke-width="8" />

    <!-- Chip Graphic -->
    <rect x="450" y="860" width="400" height="300" rx="40" fill="#d97706" stroke="#fbbf24" stroke-width="10" />
    <line x1="450" y1="960" x2="850" y2="960" stroke="#78350f" stroke-width="8" />
    <line x1="450" y1="1060" x2="850" y2="1060" stroke="#78350f" stroke-width="8" />
    <line x1="650" y1="860" x2="650" y2="1160" stroke="#78350f" stroke-width="8" />

    <!-- Photo Container Frame -->
    <rect x="${width / 2 - 620}" y="860" width="1240" height="1540" rx="60" fill="#1e293b" stroke="url(#accentGrad)" stroke-width="16" />

    <!-- Name & Title -->
    <text x="${width / 2}" y="2650" font-family="Arial, sans-serif" font-weight="900" font-size="190" fill="#ffffff" text-anchor="middle" letter-spacing="6">RIO ALFIAN</text>
    <text x="${width / 2}" y="2820" font-family="Arial, sans-serif" font-weight="800" font-size="95" fill="#38bdf8" text-anchor="middle" letter-spacing="10">TEKNIK INFORMATIKA</text>
    <text x="${width / 2}" y="2950" font-family="Arial, sans-serif" font-weight="600" font-size="80" fill="#94a3b8" text-anchor="middle" letter-spacing="8">NIM: 1247050145</text>

    <!-- Badges / Role Tags -->
    <rect x="${width / 2 - 1300}" y="3120" width="1200" height="180" rx="90" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" stroke-width="8" />
    <text x="${width / 2 - 700}" y="3240" font-family="Arial, sans-serif" font-weight="700" font-size="65" fill="#60a5fa" text-anchor="middle">JUNIOR WEB DEVELOPER (BNSP)</text>

    <rect x="${width / 2 + 100}" y="3120" width="1200" height="180" rx="90" fill="rgba(245, 158, 11, 0.15)" stroke="#f59e0b" stroke-width="8" />
    <text x="${width / 2 + 700}" y="3240" font-family="Arial, sans-serif" font-weight="700" font-size="65" fill="#fbbf24" text-anchor="middle">SEKRETARIS UMUM CSSMORA</text>

    <!-- Footer Barcode representation -->
    <g fill="#ffffff">
      ${Array.from({ length: 60 }).map((_, i) => {
        const w = (i % 3 === 0 ? 30 : (i % 2 === 0 ? 15 : 8));
        return `<rect x="${600 + i * 42}" y="3500" width="${w}" height="280" />`;
      }).join('')}
    </g>
    <text x="${width / 2}" y="3880" font-family="Courier, monospace" font-size="65" fill="#64748b" text-anchor="middle" letter-spacing="14">ID: RA-1247050145-2026-VERIFIED</text>

    <!-- Bottom Glow Bar -->
    <rect x="0" y="${height - 40}" width="${width}" height="40" fill="url(#accentGrad)" />
  </svg>
  `;

  const composites = [
    { input: Buffer.from(svgBadge), top: 0, left: 0 }
  ];

  if (photoBuffer) {
    composites.push({
      input: photoBuffer,
      top: 930,
      left: Math.round(width / 2 - 550)
    });
  }

  await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: { r: 10, g: 12, b: 20, alpha: 1 }
    }
  })
    .composite(composites)
    .webp({ quality: 90 })
    .toFile(path.join(lanyardDir, 'desain-kartu.webp'));

  console.log('Custom 3D Lanyard texture generated successfully.');
}

async function main() {
  await cleanOldAssets();
  await generateAboutAssets();
  await generateProjectAssets();
  await generateJourneyAssets();
  await generateGalleryAssets();
  await generateLanyardBadge();
  console.log('ALL ASSETS SUCCESSFULLY GENERATED!');
}

main().catch(err => {
  console.error('Fatal error generating assets:', err);
  process.exit(1);
});
