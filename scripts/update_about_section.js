const fs = require('fs');
const file = 'src/components/sections/AboutSection.tsx';
let c = fs.readFileSync(file, 'utf8');

const newShowcaseAndGallery = `const showcaseMembers = [
    // 1. CSSMoRA UIN Sunan Gunung Djati Bandung
    ...portfolioData.experiences.filter(exp => exp.id === 'exp-cssmora').map(exp => ({
        id: exp.id,
        name: exp.company,
        role: exp.position,
        description: exp.description,
        period: "June 2026 - Present",
        image: "/journey/cssmora1.webp",
        social: exp.externalLink ? { website: Array.isArray(exp.externalLink) ? exp.externalLink[0] : exp.externalLink } : undefined
    })),
    // 2. KPU Kota Bogor
    ...portfolioData.experiences.filter(exp => exp.id === 'exp-kpu').map(exp => ({
        id: exp.id,
        name: exp.company,
        role: exp.position,
        description: exp.description,
        period: "August 2023 - October 2023",
        image: "/journey/kpu2.webp",
        social: exp.externalLink ? { website: Array.isArray(exp.externalLink) ? exp.externalLink[0] : exp.externalLink } : undefined
    })),
    // 3. PBSB Kemenag RI
    ...portfolioData.experiences.filter(exp => exp.id === 'exp-pbsb').map(exp => ({
        id: exp.id,
        name: exp.company,
        role: exp.position,
        description: exp.description,
        period: "August 2024 - Present",
        image: "/journey/pbsb1.webp",
        social: exp.externalLink ? { website: Array.isArray(exp.externalLink) ? exp.externalLink[0] : exp.externalLink } : undefined
    })),
    // 4. Creative Media & Design
    ...portfolioData.experiences.filter(exp => exp.id === 'exp-design').map(exp => ({
        id: exp.id,
        name: exp.company,
        role: exp.position,
        description: exp.description,
        period: "January 2024 - Present",
        image: "/project/sylcom1.webp",
        social: exp.externalLink ? { website: Array.isArray(exp.externalLink) ? exp.externalLink[0] : exp.externalLink } : undefined
    })),
    // 5. View more
    {
        id: 'view-more',
        name: 'View more',
        role: 'Explore all experiences',
        image: '/gallery/rio-portrait-1.webp',
        social: { website: '/experience' }
    }
];

const GALLERY_IMAGES = [
    "/gallery/rio-portrait-1.webp",
    "/gallery/rio-portrait-2.webp",
    "/gallery/rio-pas-foto.webp",
    "/gallery/rio-activity-1.webp",
    "/gallery/rio-activity-2.webp",
    "/gallery/rio-activity-3.webp",
    "/gallery/rio-activity-4.webp",
    "/gallery/rio-activity-5.webp",
    "/gallery/cssmora-uinsgd.webp",
    "/gallery/pbsb-vision-future.webp",
    "/gallery/kpu-bogor-project.webp",
    "/gallery/face-ai-system.webp",
    "/gallery/kaskita-fintech.webp",
    "/gallery/sylcom-design.webp"
];`;

c = c.replace(/const showcaseMembers = \[[\s\S]*?const GALLERY_IMAGES = \[[\s\S]*?\];/m, newShowcaseAndGallery);
fs.writeFileSync(file, c);
console.log('AboutSection showcase & gallery updated.');
