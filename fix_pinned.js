const fs = require("fs");
const file = "src/components/ui/github-showcase.tsx";
let content = fs.readFileSync(file, "utf8");
content = content.replace(/const PINNED_REPOS = \[[\s\S]*?\];/m, `const PINNED_REPOS = [
  {
    name: "POLABDC",
    desc: "POLABDC Dental Clinic Management System (SaaS) powered by AI. Built with Typescript Next.js, Express, Prisma, Supabase, and Google Gemini AI.",
    stars: 8,
    forks: 1,
    lang: "TypeScript",
    url: "https://github.com/rlfian/POLABDC"
  },
  {
    name: "Digilibzx",
    desc: "Modern Full-Stack Digital Library System built with Java Spring Boot and TypeScript Next.js. Features AI-powered book summarization.",
    stars: 12,
    forks: 2,
    lang: "Java",
    url: "https://github.com/rlfian/Digilibzx"
  },
  {
    name: "Photovoltaic-PINN",
    desc: "Physics-Informed Neural Network (PINN) for Photovoltaic modeling and simulation.",
    stars: 5,
    forks: 1,
    lang: "Python",
    url: "https://github.com/rlfian/Photovoltaic-Physics-Informed-Neural-Network"
  },
  {
    name: "NeuroVision",
    desc: "Real-time computer vision detection system utilizing OpenCV, YOLO, and Python for smart monitoring and hardware-dependent IoT.",
    stars: 7,
    forks: 2,
    lang: "Python",
    url: "https://github.com/rlfian/NeuroVision-Smarter-RealTime-Detection"
  },
  {
    name: "OllamaLLM-RecomendationSystem",
    desc: "Recommendation system built on top of Ollama LLMs and Streamlit.",
    stars: 6,
    forks: 1,
    lang: "Python",
    url: "https://github.com/rlfian/OllamaLLM-RecomendationSystem"
  },
  {
    name: "MyTelkomsel-Sentiment-Insights",
    desc: "Sentiment analysis and insights pipeline for MyTelkomsel using NLP.",
    stars: 3,
    forks: 0,
    lang: "Python",
    url: "https://github.com/rlfian/MyTelkomsel-Sentiment-Insights"
  }
];`);
fs.writeFileSync(file, content);
console.log("Updated pinned repos");

