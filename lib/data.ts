// Central data store for portfolio content

export interface Project {
  id: string;
  category: string;
  name: string;
  desc: string;
  tags: string[];
  img: string;
  demo: string | null;
  source: string;
}

export interface Achievement {
  id: string;
  category: string;
  title: string;
  issuer: string;
  date: string;
  scope: string;
  credentialUrl: string | null;
}

export const ARCHIVE_PROJECTS: Project[] = [
  {
    id: "code-builders",
    category: "MERN",
    name: "Code Builders - IT Event Platform",
    desc: "A high-scale IT community management ecosystem engineered with the MERN stack. Built for real-time workshop tracking, dynamic seat registrations, and seamless user interaction layouts without operational overhead.",
    tags: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "JWT"],
    img: "/assets/projects/cb_web.png",
    demo: "https://codebuilders.co.in",
    source: "https://github.com/Jainish-2901/codebuildersofficialwebsite",
  },
  {
    id: "gyanstack",
    category: "MERN",
    name: "GyanStack - Student Study Partner",
    desc: "A progressive academic companion network for university students featuring a context-aware study mentor. Integrates high-efficiency LLM inference arrays to instantly process dense modular syllabi with smart query feedback.",
    tags: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "JWT"],
    img: "/assets/projects/gyanstack.png",
    demo: "https://gyanstack.vercel.app",
    source: "https://github.com/Jainish-2901/gyanstack",
  },
  {
    id: "gallamitra",
    category: "MERN/PERN",
    name: "GallaMitra - Multi-Tenant SaaS Billing",
    desc: "A premium, high-performance billing and vyapar ledger platform for MSMEs. Engineered for 0-buffering operations using a serverless architecture, featuring dynamic multi-tenant isolation, automated invoice generation, and custom SVG analytics powered by Neon PostgreSQL.",
    tags: ["React.js", "Vite", "Node.js", "Neon PostgreSQL", "Prisma ORM", "Tailwind CSS"],
    img: "/assets/projects/gallamitra.png",
    demo: "https://gallamitra.vercel.app",
    source: "https://github.com/Jainish-2901/gallamitra",
  },
  {
    id: "dabgar-samaj-booklet",
    category: "Full-Stack",
    name: "Dabgar Samaj Booklet",
    desc: "A comprehensive community directory and ecosystem featuring synchronized web portal and React Native Android application support. Engineered to securely store and manage member records, family demographics, and community directories with real-time sync.",
    tags: ["React.js", "Node.js", "Supabase", "React Native", "Expo", "Tailwind CSS"],
    img: "/assets/projects/dabgarsamajbooklet.png",
    demo: "https://ahmedabaddabgarsamaj.vercel.app/",
    source: "https://github.com/ahmedabaddabgarsamaj/ahmedabad-dabgarsamaj-app",
  },
  {
    id: "dab-cric-auction",
    category: "Full-Stack",
    name: "Dab Cric Auction",
    desc: "An IPL-style real-time cricket auction and tournament coordination engine featuring synchronized web and Android app support. Enables anyone to run live player bidding rounds, purse tracking, and team roster management with zero delay.",
    tags: ["React.js", "Node.js", "Supabase", "React Native", "Expo", "Tailwind CSS"],
    img: "/assets/projects/dabcricauction.png",
    demo: "https://dabcricauction.vercel.app/",
    source: "https://github.com/Jainish-2901/dabcricauction",
  },
  {
    id: "mediasaver",
    category: "PYTHON",
    name: "MediaSaver - Social Media Engine",
    desc: "A robust backend asset extraction interface powered by Python core logic. Incorporates structured client request headers and automated script workers to safely capture and parse high-definition multimedia streams with 0 buffering delay.",
    tags: ["React.js", "Tailwind CSS", "Python", "FastAPI", "yt-dlp"],
    img: "/assets/projects/mediasaver.png",
    demo: "https://mediasaverwebsite.vercel.app/",
    source: "https://github.com/Jainish-2901/MediaSaver",
  },
  {
    id: "lockr",
    category: "MERN",
    name: "Lockr - Secure Asset Vault",
    desc: "A lightweight, secure vault application optimized for personal asset encryption. Implements local data isolation patterns and low-latency decryption algorithms to preserve user data privacy securely.",
    tags: ["React.js", "Tailwind CSS", "JavaScript", "Web Crypto API"],
    img: "/assets/projects/lockr.png",
    demo: "https://lockr-safe.vercel.app/",
    source: "https://github.com/Jainish-2901/Lockr",
  },
  {
    id: "sourcing-studio",
    category: "React Web App",
    name: "Sourcing Studio - B2B Textile Hub",
    desc: "An end-to-end B2B industrial sourcing platform built with React.js. Features dynamic invoice modifiers, real-time inventory synchronization, and automated ledger bookkeeping with zero-delay metrics.",
    tags: ["React.js", "Tailwind CSS", "JavaScript"],
    img: "/assets/projects/sourcing-studio.png",
    demo: "https://sourcingstudio.vercel.app/",
    source: "https://github.com/Jainish-2901/sourcing-studio",
  },
];

export const ARCHIVE_ACHIEVEMENTS: Achievement[] = [
  {
    id: "nptel-java-programming",
    category: "CERTIFICATIONS",
    title: "IIT Kharagpur NPTEL Programming In Java",
    issuer: "National Programme on Technology Enhanced Learning",
    date: "Oct 2025",
    scope: "86% // ELITE_SILVER",
    credentialUrl:
      "https://drive.google.com/file/d/11iwrFzlFVM6OJd90TTykjEZYWnv2anX4/view",
  },
  {
    id: "hackathon-craftathon",
    category: "HACKATHONS",
    title: "Craftathon 36-Hour National Hackathon Competitor",
    issuer: "Gandhinagar University // IEEE Computer Society",
    date: "Mar 2026",
    scope: "NATIONAL // OFFLINE_DEV",
    credentialUrl: null,
  },
  {
    id: "cmat-manthan-2025",
    category: "CERTIFICATIONS",
    title: "CMAT Manthan Career Development Certification",
    issuer: "IMS // Success Simplified",
    date: "2025",
    scope: "CAREER // POST_GRAD_STRAT",
    credentialUrl:
      "https://drive.google.com/file/d/1mCJw2dAhQ524OBDn7WsAZsnYUALStEOe/view",
  },
];

export const SKILLS = {
  MERN: {
    color: "#00d4ff",
    glow: "#00d4ff40",
    icon: "⚡",
    items: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 88 },
      { name: "Node.js", level: 85 },
      { name: "MongoDB", level: 82 },
      { name: "Express.js", level: 83 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  Python: {
    color: "#a78bfa",
    glow: "#a78bfa40",
    icon: "🐍",
    items: [
      { name: "Python", level: 80 },
      { name: "FastAPI", level: 75 },
      { name: "yt-dlp", level: 72 },
      { name: "Automation", level: 78 },
    ],
  },
  PHP: {
    color: "#f59e0b",
    glow: "#f59e0b40",
    icon: "🐘",
    items: [
      { name: "PHP Core", level: 73 },
      { name: "MySQL", level: 76 },
      { name: "PostgreySQL", level: 83 },
      { name: "Bootstrap", level: 80 },
      { name: "SQL Security", level: 70 },
    ],
  },
  JavaScript: {
    color: "#34d399",
    glow: "#34d39940",
    icon: "✨",
    items: [
      { name: "JavaScript ES6+", level: 90 },
      { name: "TypeScript", level: 82 },
      { name: "HTML5 Canvas", level: 78 },
      { name: "Web APIs", level: 80 },
      { name: "Framer Motion", level: 75 },
    ],
  },
};
