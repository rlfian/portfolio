# MASTER DESIGN SYSTEM: DARK CYBER-BENTO (KINETIC HIGH-TECH MINIMALISM)

> **Universal UI/UX Master Specification**
> Gunakan dokumen ini sebagai *Single Source of Truth* untuk membangun berbagai jenis aplikasi (SaaS Dashboard, AI Tool, E-Commerce, Developer Platform, Mobile Web, dsb.) dengan konsistensi estetika yang identik dengan template referensi ini.

---

## 1. Design Philosophy & Visual Identity

### 1.1 Klasifikasi Gaya Desain
Gaya desain ini di industri modern dikenal dengan sebutan:
- **Dark Cyber-Minimalism** (atau *High-Tech Dark Bento*)
- **Linear-Style UI** (dipopulerkan oleh *Linear.app*, *Vercel*, *Raycast*, dan *Supabase*)
- **Kinetic Creative Technologist Aesthetic**

### 1.2 Pilar Utama (Design Pillars)
1. **OLED Pitch Black Dominance**: Background utama menggunakan hitam pekat (`#000000`), bukan sekadar abu-abu gelap, memberikan kontras tinggi, kesan premium, dan efisiensi baterai pada layar modern.
2. **Modular Bento Grid**: Seluruh konten dan informasi dikelompokkan ke dalam modul-modul kartu asimetris yang rapi, padat informasi, namun memiliki ruang bernapas (*breathing room*).
3. **Subtle Hairline Glassmorphism**: Elemen melayang (*floating layers*) menggunakan efek kaca gelap (*dark frosted glass*) dengan `backdrop-blur` tebal, dikelilingi garis batas (*border*) setipis rambut yang sangat halus (`border-white/5` hingga `border-white/10`).
4. **Telemetry & Technical Monospace**: Elemen status, label mini, kategori, dan angka statistik menggunakan font Monospace dengan tracking lebar (`tracking-[0.2em]`), memberikan nuansa kokpit instrumen teknik (*developer telemetry*).
5. **Kinetic High-Frequency Micro-Interactions**: Transisi fisika lembut (*spring damping*), efek teks scramble, tombol magnetik, glow border mengikuti kursor, dan pergerakan halus (*smooth inertial scroll*).

---

## 2. Color Tokens & Surface Hierarchy

Semua warna wajib menggunakan hierarki kontras berikut:

```
[Level 0: Canvas Background] ──> #000000 (Pure OLED Black)
       │
       ▼
[Level 1: Base Card Surface] ──> #0A0A0A / #111111 (Deep Zinc with 1px border)
       │
       ▼
[Level 2: Elevated / Hover]  ──> #161B22 / #1F1F1F (Subtle lift)
       │
       ▼
[Level 3: Glass / Overlays]  ──> rgba(255, 255, 255, 0.05) + backdrop-blur-2xl
```

### 2.1 CSS / Tailwind Token Definitions

```css
:root {
  /* Core Base Colors (Dark Theme First) */
  --bg-canvas: #000000;
  --bg-surface-1: #0A0A0A;
  --bg-surface-2: #111111;
  --bg-surface-3: #161B22;
  --bg-surface-glass: rgba(255, 255, 255, 0.05);

  /* Borders & Dividers */
  --border-subtle: rgba(255, 255, 255, 0.06);
  --border-medium: rgba(255, 255, 255, 0.12);
  --border-active: rgba(255, 255, 255, 0.25);

  /* Typography / Foreground */
  --text-primary: #FFFFFF;
  --text-secondary: #A1A1AA;  /* Zinc-400 */
  --text-muted: #71717A;      /* Zinc-500 */
  --text-disabled: #3F3F46;   /* Zinc-700 */

  /* Accents & Functional Colors */
  --accent-terminal-green: #39D353; /* GitHub active green / Matrix signal */
  --accent-cyan: #00F5FF;          /* Cyber telemetry */
  --accent-purple: #A855F7;        /* Generative AI / Quantum highlight */
  --accent-amber: #F59E0B;         /* Caution / Stars rating */
  --accent-danger: #EF4444;        /* Critical / Error */
}
```

---

## 3. Typography Architecture

Gunakan sistem dual-font yang tegas: **Clean Sans** untuk membaca dan judul besar, dipadukan dengan **Technical Mono** untuk metadata.

| Peran | Font Family | Style / Transform | Utility Tailwind | Contoh Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | Sans-Serif (`Inter`, `Geist`, `Plus Jakarta Sans`) | Black / Bold, Tight Tracking | `text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none` | Judul Utama Halaman, Header Banner |
| **Bento Title** | Sans-Serif | Bold, Uppercase | `text-2xl md:text-3xl font-black uppercase tracking-tight` | Header Kartu Bento, Section Titles |
| **Telemetry Tag** | Monospace (`JetBrains Mono`, `Geist Mono`) | Regular / Semibold, Extra Wide Tracking | `font-mono text-[10px] md:text-xs uppercase tracking-[0.25em] text-accent` | Kategori, Status Pill, Breadcrumb, Versi |
| **Body Text** | Sans-Serif | Medium / Normal, High Legibility | `text-sm md:text-base text-zinc-400 leading-relaxed font-normal` | Deskripsi Fitur, Konten Artikel |
| **Stat / Metric** | Sans-Serif atau Mono | Extra Bold / Tabular | `text-3xl md:text-5xl font-black tracking-tight tabular-nums` | Nilai Metrik, Counter, Total Nilai |

---

## 4. Geometry, Bento Grid & Spatial Rhythm

### 4.1 Border Radius Rules
- **Container / Bento Module**: `rounded-2xl` (16px) hingga `rounded-3xl` (24px).
- **Interactive Badges / Pill Buttons**: `rounded-full` (9999px).
- **Inner Controls (Inputs, Small Items)**: `rounded-xl` (12px).
- **Dilarang**: Menggunakan sudut tajam (`rounded-none`) atau radius inkonsisten pada level kartu yang setara.

### 4.2 Bento Layout Matrix
Tata letak bento harus selalu modular dan responsif:
```html
<!-- Standar Bento Grid Template -->
<div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
  <!-- Card Span 2 (Wide Featured) -->
  <div class="md:col-span-2 p-6 md:p-8 rounded-3xl bg-[#0A0A0A] border border-white/5 relative overflow-hidden group">
    <!-- Header with Telemetry Tag & Title -->
    <div class="space-y-2 mb-6">
      <span class="font-mono text-[10px] uppercase tracking-[0.25em] text-[#39D353]">MODULE // 01</span>
      <h3 class="text-2xl font-black uppercase tracking-tight text-white">Featured Engine</h3>
    </div>
    <p class="text-sm text-zinc-400 leading-relaxed font-normal">
      Deskripsi fungsional sistem dengan tipografi yang bersih dan nyaman dibaca.
    </p>
  </div>
  
  <!-- Card Span 1 (Square / Metric) -->
  <div class="col-span-1 p-6 rounded-3xl bg-[#0A0A0A] border border-white/5 flex flex-col justify-between">
    <div class="flex items-center justify-between text-zinc-500 text-xs font-mono">
      <span>HEALTH CHECK</span>
      <span class="h-2 w-2 rounded-full bg-[#39D353] animate-pulse"></span>
    </div>
    <div class="my-6">
      <span class="text-4xl font-black tabular-nums text-white">99.98%</span>
      <p class="text-xs text-zinc-500 mt-1">Uptime operational score</p>
    </div>
  </div>
</div>
```

---

## 5. Surface, Elevation & Lighting (The Glass Recipe)

### 5.1 The Master Card Recipe
Setiap kartu bento wajib mengikuti struktur layer ini:
1. **Background**: `#0A0A0A` (atau `bg-zinc-950`).
2. **Hairline Border**: `1px solid rgba(255, 255, 255, 0.05)`.
3. **Inner Subtle Specular Light**: `box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.03), 0 20px 50px -20px rgba(0, 0, 0, 0.7)`.
4. **Hover Elevation**: Transisi border menjadi `border-white/20` atau `border-accent/30` dalam durasi `duration-500`.
5. **Background Texture**: Grid dot halus berjarak 24px atau radial gradient halus di sudut kartu.

```html
<!-- Contoh Sintaks Tailwind untuk Kartu Standar -->
<div class="relative p-6 rounded-3xl bg-[#0A0A0A] border border-white/10 hover:border-white/25 transition-all duration-500 overflow-hidden backdrop-blur-xl group">
  <!-- Specular Glow Effect on Hover -->
  <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.05)_0%,_transparent_70%)] pointer-events-none" />
  
  <!-- Subtle Background Dot Grid -->
  <div class="absolute inset-0 opacity-[0.02] pointer-events-none" style="background-image: radial-gradient(circle at 2px 2px, white 1px, transparent 0); background-size: 24px 24px;" />

  <!-- Content -->
  <div class="relative z-10">
    <!-- Slot Konten Aplikasi -->
  </div>
</div>
```

---

## 6. Kinetic & Motion Physics (Framer Motion & GSAP)

Jangan gunakan animasi linier standar. Semua pergerakan wajib menggunakan kurva fisika pegas (*spring dynamics*).

### 6.1 Parameter Spring Standar (Framer Motion)
```typescript
export const springTransition = {
  type: "spring",
  stiffness: 120,
  damping: 25,
  mass: 1
};

export const snappySpring = {
  type: "spring",
  stiffness: 300,
  damping: 30
};
```

### 6.2 Micro-Interactions Wajib
1. **Interactive Magnetic Lift**: Elemen tombol atau badge sedikit bergerak mengikuti kursor saat disentuh.
2. **Scramble Text Decoder**: Teks judul atau kode biner melakukan efek "matrix decoding" saat masuk ke viewport atau di-hover.
3. **Smooth Inertial Scroll**: Menggunakan Lenis Smooth Scroll atau GSAP ScrollTrigger untuk mengeliminasi scrolling patah-patah bawaan browser.
4. **Subtle Gradient Ambient Drift**: Background gradient mesh bergerak lambat (durasi 15-30 detik) di belakang konten utama.

---

## 7. Universal Adaptability (Cara Menggunakan di Berbagai Kasus Program)

Template UI ini dapat langsung diterapkan ke jenis program apa pun dengan pemetaan komponen berikut:

| Jenis Kasus / Aplikasi | Komponen Hero | Isi Modul Bento Grid | Aksen Telemetry |
| :--- | :--- | :--- | :--- |
| **SaaS Dashboard / B2B** | ARR / Realtime KPI & Quick Action Drawer | Active Users Map, System Health, Billing Tier, Logs Feed | Terminal Green (`#39D353`) / Cyan |
| **AI / Machine Learning Tool** | Prompt Input Box + Neural Canvas View | Latency Monitor, Token Usage, Active Models, Output Preview | Purple AI Glow (`#A855F7`) / Electric Cyan |
| **E-Commerce / Marketplace** | Featured Product 3D Spotlight | Stock Meter, Flash Sales Timer, Trending Badges, Checkout Drawer | Pure White (`#FFFFFF`) / Amber Highlight |
| **Healthcare / Biotech** | Vital Signs Realtime Waveform | Patient Metrics, Diagnostic Scanner, Lab Queue, Security Seal | Medical Cyan (`#00F5FF`) / Clean Emerald |
| **Developer Tools / Cloud** | CLI Terminal Interactive Box | Deployment Pipeline, GitHub Sync, Docker Containers, API Keys | High-Contrast Green (`#39D353`) |
| **Finance / Fintech / Web3** | Portfolio Balance & Live Chart | Gas Fee Tracker, Liquidity Pools, Transaction History, Staking Meter | Gold/Amber (`#F59E0B`) / Cyber Green |

---

## 8. Anti-Slop & Quality Floor (Aturan Larangan)

Saat mengimplementasikan gaya ini ke program baru, patuhi aturan kualitas berikut:
- ❌ **Dilarang**: Gradien ungu-ke-merah muda murahan ala template AI generik (*no generic purple-to-blue AI gradients*).
- ❌ **Dilarang**: Menggunakan border tebal warna-warni yang mencolok; gunakan selalu batas halus bernuansa *hairline* (`border-white/5` hingga `border-white/10`).
- ❌ **Dilarang**: Menggunakan kartu di dalam kartu (*nested card in card*) secara berlebihan yang merusak hierarki visual.
- ❌ **Dilarang**: `transition: all` yang menganimasikan `width` atau `height` secara kaku; selalu gunakan properti komposit (`transform`, `opacity`).
- ❌ **Dilarang**: Menggunakan teks miring (*italics*) di dalam judul roman kapital besar.
- ❌ **Dilarang**: Menampilkan scrollbar horizontal liar (selalu gunakan `overflow-x: clip` pada root container).

---

## 9. Instruksi untuk AI Coding Assistant di Proyek Baru

Setiap kali Anda meminta AI (seperti Gemini, Claude, Cursor, atau Antigravity) untuk membuat aplikasi baru dengan tampilan ini, cukup sertakan instruksi berikut dalam prompt Anda:

> *"Bangun antarmuka aplikasi ini dengan mengacu 100% pada aturan desain di `DESIGN.md`: gunakan tema Dark Cyber-Minimalism / Linear Bento Grid, background OLED #000000, kartu zinc #0A0A0A dengan hairline border 1px border-white/5, tipografi display sans uppercase dipadu monospace telemetry tags tracking-[0.25em], serta transisi spring physics."*
