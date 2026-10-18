const fs = require('fs');
const file = 'src/components/sections/StatsSection.tsx';
let c = fs.readFileSync(file, 'utf8');

const newGalleryImages = `        const galleryImages = [
            { src: '/gallery/rio-portrait-1.webp', alt: 'Rio Alfian Portrait' },
            { src: '/gallery/rio-portrait-2.webp', alt: 'Rio Alfian Campus' },
            { src: '/gallery/rio-pas-foto.webp', alt: 'Rio Alfian Formal Photo' },
            { src: '/gallery/rio-activity-1.webp', alt: 'Activity 1' },
            { src: '/gallery/rio-activity-2.webp', alt: 'Activity 2' },
            { src: '/gallery/rio-activity-3.webp', alt: 'Activity 3' },
            { src: '/gallery/rio-activity-4.webp', alt: 'Activity 4' },
            { src: '/gallery/rio-activity-5.webp', alt: 'Activity 5' },
            { src: '/gallery/cssmora-uinsgd.webp', alt: 'CSSMoRA UIN SGD' },
            { src: '/gallery/pbsb-vision-future.webp', alt: 'PBSB Vision Future' },
            { src: '/gallery/kpu-bogor-project.webp', alt: 'KPU Kota Bogor Project' },
            { src: '/gallery/face-ai-system.webp', alt: 'Face AI Attendance System' },
            { src: '/gallery/kaskita-fintech.webp', alt: 'KasKita Fintech App' },
            { src: '/gallery/sylcom-design.webp', alt: 'Sylcom UI/UX Design' }
        ];`;

c = c.replace(/const galleryImages = \[[\s\S]*?\];/m, newGalleryImages.trim());
fs.writeFileSync(file, c);
console.log('StatsSection gallery updated.');
