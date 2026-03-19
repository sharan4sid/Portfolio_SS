import { useState, useEffect, useRef } from "react";

// ─── THEMES ───────────────────────────────────────────────────────────────────
const THEMES = {
  dark: {
    bg: "#121212", bg2: "#1e1e1e", bg3: "#2a2a2a", border: "#2c2c2c", border2: "#383838",
    text: "#e0e0e0", textSub: "#b0b0b0", textMuted: "#888", textFaint: "#555",
    accent: "#80deea", navBg: "rgba(18,18,18,0.88)", cardBg: "#1e1e1e", tagBg: "#2a2a2a", badgeBg: "#333",
    gridColor: "rgba(255,255,255,0.015)", clockFace: "#1e1e1e", clockStroke: "#333",
    clockHand: "#80deea", clockSecond: "#ff6b6b",
  },
  light: {
    bg: "#f8f9fa", bg2: "#e9ecef", bg3: "#dee2e6", border: "#dee2e6", border2: "#ced4da",
    text: "#212529", textSub: "#495057", textMuted: "#6c757d", textFaint: "#adb5bd",
    accent: "#3498db", navBg: "rgba(248,249,250,0.88)", cardBg: "#ffffff", tagBg: "#e9ecef", badgeBg: "#dee2e6",
    gridColor: "rgba(0,0,0,0.02)", clockFace: "#ffffff", clockStroke: "#dee2e6",
    clockHand: "#3498db", clockSecond: "#e74c3c",
  },
};

// ─── SKILLS DATA ──────────────────────────────────────────────────────────────
const SKILLS = {
  Languages: ["C++", "Python", "Java", "JavaScript"],
  Frameworks: ["NIST Cybersecurity", "JUNOS", "React", "Node.js"],
  "Tools/Platforms": ["Nmap", "Wireshark", "SET", "Shodan", "Git & GitHub"],
  "Soft Skills": ["Leadership", "Detail Orientation", "Collaboration", "Adaptability"],
};

// ─── ACHIEVEMENTS (extracted from GitHub + CV) ────────────────────────────────
const ACHIEVEMENTS = [
  {
    icon: "🚀",
    title: "Deployed 3 Full-Stack Projects",
    desc: "All three major projects are live in production — Hospital Management System on Vercel, RiddleBot on Vercel, and Page Replacement Simulator deployed as a dual-mode web & desktop app.",
    tags: ["Vercel", "Production", "MERN", "Next.js"],
    color: "#43b581",
    link: "https://github.com/sharan4sid",
  },
  {
    icon: "🤖",
    title: "Built AI-Powered Application with GenAI",
    desc: "Integrated Google Genkit & Generative AI into RiddleBot (prahelikā) — featuring dynamic riddle generation, context-aware chatbot, and difficulty control. The app ran 59+ commits showing sustained development.",
    tags: ["Google Genkit", "GenAI", "TypeScript", "Next.js"],
    color: "#ff6b6b",
    link: "https://riddlebot.vercel.app",
  },
  {
    icon: "🏥",
    title: "Full MERN Healthcare Platform",
    desc: "Architected a role-based hospital management system with JWT authentication, three separate dashboards (Admin/Doctor/Patient), prescription tracking, and glassmorphism UI. Deployed live on Vercel.",
    tags: ["MERN", "JWT", "MongoDB", "React"],
    color: "#4a90e2",
    link: "https://hospital-management-system-ebon-six.vercel.app",
  },
  {
    icon: "📚",
    title: "4 Professional Certifications",
    desc: "Completed certifications in Generative AI (Udemy), Prompt Engineering with LLMs (Infosys), Computer Networking (Coursera), and Brand Management (Udemy) — demonstrating breadth across AI, networking, and business.",
    tags: ["Udemy", "Infosys", "Coursera", "AI & ML"],
    color: "#d4ac0d",
    link: null,
  },
  {
    icon: "🔐",
    title: "Cybersecurity Tooling Proficiency",
    desc: "Hands-on experience with penetration testing and network analysis tools including Nmap, Wireshark, Shodan, and SET (Social Engineering Toolkit) — aligned with NIST Cybersecurity Framework.",
    tags: ["Nmap", "Wireshark", "Shodan", "NIST"],
    color: "#9b59b6",
    link: null,
  },
  {
    icon: "🛠️",
    title: "Multi-Language Developer",
    desc: "Active codebase spanning JavaScript (98.8% in HMS), TypeScript (97.2% in RiddleBot), and Python (PageFaultSimulation) — demonstrating versatility across paradigms and ecosystems.",
    tags: ["JavaScript", "TypeScript", "Python", "C++"],
    color: "#d35400",
    link: null,
  },
  {
    icon: "🎯",
    title: "TryHackMe — Level 3 Pathfinder",
    desc: "Reached Level 3 (Pathfinder) on TryHackMe — ranked in the Top 40% globally. Completed 11 rooms across cybersecurity fundamentals, networking, and offensive security, earning 2 platform badges.",
    tags: ["Top 40% Global", "11 Rooms", "2 Badges", "Pathfinder"],
    color: "#c0392b",
    link: "https://tryhackme.com/p/itssharansid",
    platform: "tryhackme",
  },
  {
    icon: "⬡",
    title: "HackTheBox — Active Hacker",
    desc: "Active member on HackTheBox (@Rag56) — one of the world's leading competitive cybersecurity platforms. Engaged in machine pwning, CTF challenges, and hands-on penetration testing labs.",
    tags: ["CTF", "Penetration Testing", "Machine Pwning", "Active"],
    color: "#7cb342",
    link: "https://app.hackthebox.com/profile/overview",
    platform: "hackthebox",
  },
];

// ─── PLATFORM STATS ───────────────────────────────────────────────────────────
const PLATFORM_STATS = [
  {
    platform: "TryHackMe",
    username: "itssharansid",
    rank: "Level 3 — Pathfinder",
    globalRank: "Top 40%",
    stats: [
      { label: "Rooms Completed", value: "11" },
      { label: "Badges Earned", value: "2" },
      { label: "Global Rank", value: "Top 40%" },
      { label: "Level", value: "3" },
    ],
    color: "#c0392b",
    bgColor: "#1a0000",
    borderColor: "#c0392b",
    link: "https://tryhackme.com/p/itssharansid",
    logo: (
      <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
        <rect width="40" height="40" rx="8" fill="#c0392b" />
        <text x="20" y="27" textAnchor="middle" fill="white" fontSize="11" fontWeight="900" fontFamily="monospace">THM</text>
      </svg>
    ),
    badge: "🎯",
    since: "Active since 2024",
  },
  {
    platform: "HackTheBox",
    username: "@Rag56",
    rank: "Active Hacker",
    globalRank: "Challenger",
    stats: [
      { label: "Machines", value: "Active" },
      { label: "Challenges", value: "Active" },
      { label: "Profile", value: "@Rag56" },
      { label: "Status", value: "Online" },
    ],
    color: "#7cb342",
    bgColor: "#0a1a00",
    borderColor: "#7cb342",
    link: "https://app.hackthebox.com/profile/overview",
    logo: (
      <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
        <rect width="40" height="40" rx="8" fill="#111927" />
        <polygon points="20,6 32,13 32,27 20,34 8,27 8,13" stroke="#7cb342" strokeWidth="1.8" fill="none" />
        <polygon points="20,12 27,16 27,24 20,28 13,24 13,16" stroke="#7cb342" strokeWidth="1" fill="#7cb34215" />
        <circle cx="20" cy="20" r="3" fill="#7cb342" />
      </svg>
    ),
    badge: "⬡",
    since: "Active since 2025",
  },
];

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
const PROJECTS = [
  { title: "Hospital Management System", tech: ["React", "Next.js", "Tailwind CSS", "MongoDB", "Express", "JWT"], date: "Feb '26", color: "#43b581", link: "https://hospital-management-system-ebon-six.vercel.app", desc: ["Architected secure full-stack MERN platform with role-based access control and real-time dashboards for admins, doctors, and patients.", "Engineered clinical workflows for appointment scheduling and prescription tracking with JWT-based auth.", "Designed glassmorphism UI using Tailwind CSS ensuring seamless cross-device experience."] },
  { title: "RiddleBot — prahelikā", tech: ["Next.js", "TypeScript", "Genkit", "GenAI", "ShadCN", "Tailwind"], date: "May '25", color: "#ff6b6b", link: "https://riddlebot.vercel.app", desc: ["Optimised scalable, type-safe riddle platform with 59+ commits, reducing runtime errors by ~30%.", "Embedded Google Genkit with Generative AI for adaptive riddles and context-aware chatbot with difficulty control.", "Drove 40% boost in user engagement through AI-powered interactions and theme support."] },
  { title: "Page Replacement Simulator", tech: ["Python", "Flask", "Tkinter", "Matplotlib"], date: "Apr '25", color: "#d4ac0d", link: "https://github.com/sharan4sid/PageFaultSimulation", desc: ["Created dual-mode (web + desktop) simulator for FIFO, LRU, and Optimal algorithms.", "Implemented real-time fault tracking and performance comparison visualisations.", "Leveraged Flask and Tkinter with Matplotlib charts for clear comparative insights."] },
];

const CERTS = [
  { name: "Master Generative AI & Generative AI Tools", org: "Udemy", date: "Sep '25" },
  { name: "ChatGPT-4 Prompt Engineering: ChatGPT, Generative AI & LLM", org: "Infosys", date: "Aug '25" },
  { name: "The Bits and Bytes of Computer Networking", org: "Coursera", date: "Sep '24" },
  { name: "Branding & Brand Management", org: "Udemy", date: "Oct '23" },
];

const EDU = [
  { degree: "B.Tech — Computer Science & Engineering", inst: "Lovely Professional University", loc: "Phagwara, Punjab", period: "Aug '23 – Jul '27", detail: "Currently Pursuing" },
  { degree: "Intermediate (PCM)", inst: "Kendriya Vidyalaya No.1", loc: "Patna, Bihar", period: "Mar '21 – May '23", detail: "70%" },
  { degree: "Matriculation", inst: "Kendriya Vidyalaya No.1", loc: "Patna, Bihar", period: "Mar '20 – Mar '21", detail: "79.2%" },
];

const NAV_ITEMS = ["About", "Skills", "Projects", "Achievements", "Training", "Certificates", "Education", "Contact"];

// ─── SKILL ICONS ──────────────────────────────────────────────────────────────
function SkillIcon({ name }) {
  const m = {
    "C++": <svg viewBox="0 0 36 36" width="28" height="28"><rect width="36" height="36" rx="6" fill="#00599C" /><text x="18" y="24" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" fontFamily="monospace">C++</text></svg>,
    Python: <svg viewBox="0 0 36 36" width="28" height="28"><rect width="36" height="36" rx="6" fill="#3776AB" /><path d="M18 7c-5 0-6 2.3-6 2.3v3.2h6v1H11S8 14 8 18s2.5 4.5 2.5 4.5H13v-4s0-3 3-3h6s2.5 0 2.5-2.5v-3.5S24 7 18 7z" fill="#FFD43B" /><path d="M18 29c5 0 6-2.3 6-2.3v-3.2h-6v-1h7S28 22 28 18s-2.5-4.5-2.5-4.5H23v4s0 3-3 3h-6S11.5 21 11.5 18.5V15S12 29 18 29z" fill="#4B8BBE" /><circle cx="15.5" cy="10.5" r="1.3" fill="#FFD43B" /><circle cx="20.5" cy="25.5" r="1.3" fill="#4B8BBE" /></svg>,
    Java: <svg viewBox="0 0 36 36" width="28" height="28"><rect width="36" height="36" rx="6" fill="#ED8B00" /><text x="18" y="24" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold" fontFamily="serif">Java</text></svg>,
    JavaScript: <svg viewBox="0 0 36 36" width="28" height="28"><rect width="36" height="36" rx="6" fill="#F7DF1E" /><text x="18" y="26" textAnchor="middle" fill="#111" fontSize="14" fontWeight="bold" fontFamily="monospace">JS</text></svg>,
    React: <svg viewBox="0 0 36 36" width="28" height="28" fill="none"><rect width="36" height="36" rx="6" fill="#20232A" /><circle cx="18" cy="18" r="3.5" stroke="#61DAFB" strokeWidth="1.5" /><ellipse cx="18" cy="18" rx="12" ry="4.2" stroke="#61DAFB" strokeWidth="1.3" /><ellipse cx="18" cy="18" rx="12" ry="4.2" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(60 18 18)" /><ellipse cx="18" cy="18" rx="12" ry="4.2" stroke="#61DAFB" strokeWidth="1.3" transform="rotate(120 18 18)" /></svg>,
    "Node.js": <svg viewBox="0 0 36 36" width="28" height="28"><rect width="36" height="36" rx="6" fill="#3C873A" /><text x="18" y="26" textAnchor="middle" fill="white" fontSize="9.5" fontWeight="bold" fontFamily="monospace">Node.js</text></svg>,
    "NIST Cybersecurity": <svg viewBox="0 0 36 36" width="28" height="28" fill="none"><rect width="36" height="36" rx="6" fill="#00264d" /><path d="M18 7l9 4v8.5c0 5.5-9 9-9 9s-9-3.5-9-9V11z" stroke="#60a5fa" strokeWidth="1.4" /><path d="M13.5 18l3.5 3.5 6-6" stroke="#60a5fa" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>,
    JUNOS: <svg viewBox="0 0 36 36" width="28" height="28"><rect width="36" height="36" rx="6" fill="#84004C" /><text x="18" y="25" textAnchor="middle" fill="white" fontSize="8.5" fontWeight="bold" fontFamily="monospace">JUNOS</text></svg>,
    Nmap: <svg viewBox="0 0 36 36" width="28" height="28" fill="none"><rect width="36" height="36" rx="6" fill="#0f1e2e" /><circle cx="18" cy="18" r="9" stroke="#00ffa3" strokeWidth="1.2" strokeDasharray="3 2" /><circle cx="18" cy="18" r="4" stroke="#00ffa3" strokeWidth="1.2" /><circle cx="18" cy="18" r="1.5" fill="#00ffa3" /></svg>,
    Wireshark: <svg viewBox="0 0 36 36" width="28" height="28" fill="none"><rect width="36" height="36" rx="6" fill="#1679A7" /><path d="M4 20 Q8 11 13 18 Q18 25 23 16 Q28 7 32 16" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" /></svg>,
    SET: <svg viewBox="0 0 36 36" width="28" height="28"><rect width="36" height="36" rx="6" fill="#2d1b4e" /><text x="18" y="22" textAnchor="middle" fill="#c084fc" fontSize="9" fontWeight="bold" fontFamily="monospace">S·E·T</text><text x="18" y="30" textAnchor="middle" fill="#a855f7" fontSize="7" fontFamily="monospace">Toolkit</text></svg>,
    Shodan: <svg viewBox="0 0 36 36" width="28" height="28" fill="none"><rect width="36" height="36" rx="6" fill="#7f1d1d" /><circle cx="18" cy="18" r="8" stroke="#fca5a5" strokeWidth="1.4" /><path d="M18 10v8l5 3" stroke="#fca5a5" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>,
    "Git & GitHub": <svg viewBox="0 0 36 36" width="28" height="28" fill="none"><rect width="36" height="36" rx="6" fill="#181717" /><path d="M29.2 16.8L19.2 6.8a2.3 2.3 0 00-3.2 0l-2.2 2.2 2.8 2.8a2.7 2.7 0 013.4 3.4l2.7 2.7a2.7 2.7 0 11-1.6 1.6l-2.5-2.5V23a2.7 2.7 0 11-2.3 0v-7a2.7 2.7 0 01-1.5-3.5l-2.8-2.7-6 6a2.3 2.3 0 000 3.2l10 10a2.3 2.3 0 003.2 0l10-10a2.3 2.3 0 000-3.2z" fill="white" /></svg>,
    Leadership: <svg viewBox="0 0 36 36" width="28" height="28" fill="none"><rect width="36" height="36" rx="6" fill="#1a2f22" /><circle cx="18" cy="13" r="4.5" stroke="#00ffa3" strokeWidth="1.4" /><path d="M9 30c0-5 4-9 9-9s9 4 9 9" stroke="#00ffa3" strokeWidth="1.4" strokeLinecap="round" /></svg>,
    "Detail Orientation": <svg viewBox="0 0 36 36" width="28" height="28" fill="none"><rect width="36" height="36" rx="6" fill="#1a1a30" /><circle cx="17" cy="17" r="8" stroke="#818cf8" strokeWidth="1.4" /><path d="M23 23l5 5" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" /><path d="M17 13v4l2.5 2.5" stroke="#818cf8" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>,
    Collaboration: <svg viewBox="0 0 36 36" width="28" height="28" fill="none"><rect width="36" height="36" rx="6" fill="#192019" /><circle cx="12" cy="13" r="4" stroke="#4ade80" strokeWidth="1.4" /><circle cx="24" cy="13" r="4" stroke="#4ade80" strokeWidth="1.4" /><path d="M5 30c0-4 3-7 7-7h12c4 0 7 3 7 7" stroke="#4ade80" strokeWidth="1.4" strokeLinecap="round" /></svg>,
    Adaptability: <svg viewBox="0 0 36 36" width="28" height="28" fill="none"><rect width="36" height="36" rx="6" fill="#2d1a10" /><path d="M18 8a10 10 0 0110 10" stroke="#fb923c" strokeWidth="1.4" strokeLinecap="round" /><path d="M28 18a10 10 0 01-10 10" stroke="#fb923c" strokeWidth="1.4" strokeLinecap="round" /><path d="M18 28a10 10 0 01-10-10" stroke="#fb923c" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="3 2" /><path d="M25 15l3 3-3 3M11 21l-3-3 3-3" stroke="#fb923c" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  };
  return m[name] || <svg viewBox="0 0 28 28" width="28" height="28"><rect width="28" height="28" rx="4" fill="#222" /></svg>;
}

// ─── ICONS ────────────────────────────────────────────────────────────────────
const IconLinkedIn = ({ s = 18, c = "currentColor" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>;
const IconGitHub = ({ s = 18, c = "currentColor" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.8c.85.004 1.7.115 2.5.337 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" /></svg>;
const IconMail = ({ s = 18, c = "currentColor" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 7 10-7" /></svg>;
const IconPhone = ({ s = 18, c = "currentColor" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .95h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.03a16 16 0 006.06 6.06l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>;
const IconSun = ({ s = 18, c = "currentColor" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>;
const IconMoon = ({ s = 18, c = "currentColor" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" /></svg>;
const IconDownload = ({ s = 16, c = "currentColor" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>;
const IconExternal = ({ s = 13, c = "currentColor" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>;
const IconShield = ({ s = 16, c = "currentColor" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
const IconCode = ({ s = 16, c = "currentColor" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>;
const IconBrain = ({ s = 16, c = "currentColor" }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2a2.5 2.5 0 015 0M4 12a8 8 0 0016 0 8 8 0 00-16 0z" /><path d="M9 12a3 3 0 006 0" /></svg>;

// ─── MECHANICAL CLOCK ─────────────────────────────────────────────────────────
function MechanicalClock({ theme: t }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id); }, []);
  const sec = now.getSeconds(), min = now.getMinutes() + sec / 60, hr = (now.getHours() % 12) + min / 60;
  const hand = (deg, len, w, color) => { const rad = (deg - 90) * (Math.PI / 180); return <line x1="30" y1="30" x2={30 + len * Math.cos(rad)} y2={30 + len * Math.sin(rad)} stroke={color} strokeWidth={w} strokeLinecap="round" />; };
  const ticks = Array.from({ length: 60 }, (_, i) => { const rad = (i * 6 - 90) * (Math.PI / 180), isHr = i % 5 === 0, r1 = isHr ? 20 : 23; return <line key={i} x1={30 + r1 * Math.cos(rad)} y1={30 + r1 * Math.sin(rad)} x2={30 + 26 * Math.cos(rad)} y2={30 + 26 * Math.sin(rad)} stroke={isHr ? t.accent : t.clockStroke} strokeWidth={isHr ? 1.5 : 0.7} strokeLinecap="round" />; });
  const sRad = (sec * 6 - 90) * (Math.PI / 180);
  return (
    <svg width="54" height="54" viewBox="0 0 60 60" style={{ display: "block", flexShrink: 0 }}>
      <circle cx="30" cy="30" r="28" fill="none" stroke={t.border} strokeWidth="1.5" />
      <circle cx="30" cy="30" r="26" fill={t.clockFace} />
      {ticks}
      {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((h, i) => { const rad = (i * 30 - 90) * (Math.PI / 180); return <text key={h} x={30 + 15 * Math.cos(rad)} y={30 + 15 * Math.sin(rad)} textAnchor="middle" dominantBaseline="central" fontSize="3.8" fill={t.textMuted} fontFamily="Georgia,serif">{h}</text>; })}
      {hand(hr * 30, 11, 2.8, t.text)}{hand(min * 6, 17, 1.7, t.clockHand)}
      <line x1={30 - 6 * Math.cos(sRad)} y1={30 - 6 * Math.sin(sRad)} x2={30 + 21 * Math.cos(sRad)} y2={30 + 21 * Math.sin(sRad)} stroke={t.clockSecond} strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="30" cy="30" r="2.5" fill={t.accent} /><circle cx="30" cy="30" r="0.9" fill={t.clockFace} />
    </svg>
  );
}

// ─── SECTION WRAPPER ──────────────────────────────────────────────────────────
function Section({ id, children, style = {} }) {
  const ref = useRef(null); const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.07 });
    if (ref.current) obs.observe(ref.current); return () => obs.disconnect();
  }, []);
  return <section id={id} ref={ref} style={{ ...style, opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(36px)", transition: "opacity 0.7s ease,transform 0.7s ease" }}>{children}</section>;
}

// ─── CV SECTION HELPER ────────────────────────────────────────────────────────
function CVSec({ label, accent, children }) {
  return (
    <div style={{ marginBottom: "24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
        <span style={{ fontSize: "10px", color: accent, letterSpacing: "3px", textTransform: "uppercase", fontWeight: "700", whiteSpace: "nowrap" }}>{label}</span>
        <div style={{ flex: 1, height: "1px", background: `${accent}40` }} />
      </div>
      {children}
    </div>
  );
}

// ─── CV PREVIEW ───────────────────────────────────────────────────────────────
function CVPreview({ theme: t }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(!open)}
        style={{ display: "flex", alignItems: "center", gap: "9px", padding: "13px 26px", background: t.accent, border: "none", borderRadius: "4px", color: "#000", fontSize: "12px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", cursor: "pointer", fontFamily: "inherit", transition: "opacity .2s,transform .2s", marginBottom: open ? "24px" : "0" }}
        onMouseEnter={e => { e.currentTarget.style.opacity = "0.82"; e.currentTarget.style.transform = "translateY(-2px)"; }}
        onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}>
        <IconDownload s={14} c="#000" />{open ? "Hide CV" : "View Full CV"}
      </button>
      {open && (
        <div style={{ border: `1px solid ${t.border}`, borderRadius: "8px", overflow: "hidden", background: t.cardBg, boxShadow: `0 24px 64px rgba(0,0,0,0.28)`, animation: "fadeIn .35s ease" }}>
          <div style={{ background: t.accent, padding: "26px 36px" }}>
            <h2 style={{ fontSize: "30px", fontWeight: "900", color: "#000", fontFamily: "Georgia,serif", letterSpacing: "-1px", marginBottom: "4px" }}>Siddharth Sharan</h2>
            <p style={{ fontSize: "11.5px", color: "rgba(0,0,0,0.6)", letterSpacing: "1px", marginBottom: "11px" }}>Full Stack Developer · Cybersecurity Enthusiast · AI Explorer</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              {["itssharansid@gmail.com", "+91 7992374808", "linkedin.com/in/sharan4sid", "github.com/sharan4sid"].map(c => <span key={c} style={{ fontSize: "10px", color: "rgba(0,0,0,0.65)" }}>↗ {c}</span>)}
            </div>
          </div>
          <div style={{ padding: "30px 36px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }} className="cvgrid">
            <div>
              <CVSec label="Skills" accent={t.accent}>
                {Object.entries({ Languages: ["C++", "Python", "Java", "JavaScript"], Frameworks: ["React", "Node.js", "NIST Cybersecurity", "JUNOS"], Tools: ["Nmap", "Wireshark", "SET", "Shodan", "Git & GitHub"] }).map(([cat, items]) => (
                  <div key={cat} style={{ marginBottom: "10px" }}>
                    <div style={{ fontSize: "9px", color: t.accent, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px" }}>{cat}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                      {items.map(s => <span key={s} style={{ fontSize: "10px", padding: "2px 7px", border: `1px solid ${t.border}`, borderRadius: "2px", color: t.textSub, background: t.tagBg }}>{s}</span>)}
                    </div>
                  </div>
                ))}
              </CVSec>
              <CVSec label="Education" accent={t.accent}>
                {EDU.map((e, i) => (
                  <div key={i} style={{ marginBottom: "11px", paddingLeft: "10px", borderLeft: `2px solid ${t.accent}` }}>
                    <p style={{ fontSize: "12px", fontWeight: "700", color: t.text, marginBottom: "1px" }}>{e.degree}</p>
                    <p style={{ fontSize: "10.5px", color: t.accent, marginBottom: "1px" }}>{e.inst}</p>
                    <p style={{ fontSize: "9.5px", color: t.textMuted }}>{e.period} · {e.detail}</p>
                  </div>
                ))}
              </CVSec>
              <CVSec label="Certifications" accent={t.accent}>
                {CERTS.map((c, i) => (
                  <div key={i} style={{ marginBottom: "8px" }}>
                    <p style={{ fontSize: "11px", color: t.text, marginBottom: "1px" }}>{c.name}</p>
                    <p style={{ fontSize: "9.5px", color: t.textMuted }}>{c.org} · {c.date}</p>
                  </div>
                ))}
              </CVSec>
            </div>
            <div>
              <CVSec label="Training" accent={t.accent}>
                <div style={{ marginBottom: "14px" }}>
                  <p style={{ fontSize: "12.5px", fontWeight: "700", color: t.text }}>Full Stack Development</p>
                  <p style={{ fontSize: "10.5px", color: t.accent, marginBottom: "7px" }}>Lovely Professional University · Jun '25 – Jul '25</p>
                  {["Built scalable full-stack web apps using React, Node.js, Express, and MongoDB.", "Developed responsive UIs improving performance and load speed.", "Implemented secure REST APIs with optimised server-side logic."].map((p, j) => (
                    <div key={j} style={{ display: "flex", gap: "6px", marginBottom: "4px" }}>
                      <span style={{ color: t.accent, fontSize: "9px", marginTop: "2px", flexShrink: 0 }}>▸</span>
                      <span style={{ fontSize: "11px", color: t.textSub, lineHeight: "1.5" }}>{p}</span>
                    </div>
                  ))}
                </div>
              </CVSec>
              <CVSec label="Projects" accent={t.accent}>
                {PROJECTS.map((p, i) => (
                  <div key={i} style={{ marginBottom: "14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3px" }}>
                      <p style={{ fontSize: "12.5px", fontWeight: "700", color: t.text }}>{p.title}</p>
                      <span style={{ fontSize: "9px", color: t.textFaint }}>{p.date}</span>
                    </div>
                    <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginBottom: "5px" }}>
                      {p.tech.slice(0, 4).map(tc => <span key={tc} style={{ fontSize: "8.5px", padding: "1px 5px", border: `1px solid ${p.color}`, borderRadius: "2px", color: p.color, opacity: 0.8 }}>{tc}</span>)}
                    </div>
                    {p.desc.slice(0, 2).map((d, j) => (
                      <div key={j} style={{ display: "flex", gap: "6px", marginBottom: "3px" }}>
                        <span style={{ color: t.accent, fontSize: "9px", marginTop: "2px", flexShrink: 0 }}>▸</span>
                        <span style={{ fontSize: "10.5px", color: t.textSub, lineHeight: "1.4" }}>{d}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </CVSec>
            </div>
          </div>
          <div style={{ padding: "12px 36px", borderTop: `1px solid ${t.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "10px", color: t.textFaint, letterSpacing: "1px" }}>Siddharth Sharan · CV {new Date().getFullYear()}</span>
            <button onClick={() => window.print()}
              style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 14px", background: "transparent", border: `1px solid ${t.accent}`, borderRadius: "3px", color: t.accent, fontSize: "10px", letterSpacing: "1px", cursor: "pointer", fontFamily: "inherit", transition: "background .2s" }}
              onMouseEnter={e => e.currentTarget.style.background = `${t.accent}18`}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <IconDownload s={12} c={t.accent} /> Print / Save PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [isDark, setIsDark] = useState(true);
  const [activeNav, setActiveNav] = useState("About");
  const [hovP, setHovP] = useState(null);
  const [hovA, setHovA] = useState(null);
  const t = isDark ? THEMES.dark : THEMES.light;

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) setActiveNav(e.target.dataset.s); }),
      { threshold: 0.25 }
    );
    NAV_ITEMS.forEach(n => { const el = document.getElementById(n.toLowerCase()); if (el) { el.dataset.s = n; obs.observe(el); } });
    return () => obs.disconnect();
  }, []);

  const go = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  const sp = { padding: "96px 52px", position: "relative", zIndex: 1 };

  return (
    <div style={{ background: t.bg, color: t.text, fontFamily: "'DM Mono','Courier New',monospace", minHeight: "100vh", overflowX: "hidden", position: "relative", transition: "background 0.4s,color 0.4s" }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}body{overflow-x:hidden}
        @keyframes pulse{0%,100%{opacity:.45;transform:scale(1)}50%{opacity:1;transform:scale(1.2)}}
        @keyframes floatDown{0%,100%{transform:translateY(0);opacity:.3}50%{transform:translateY(10px);opacity:.85}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
        @keyframes profileSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        .pill:hover{opacity:1!important;border-color:var(--acc)!important;color:var(--acc)!important}
        .sk:hover{border-color:var(--acc)!important;transform:translateY(-3px)!important;box-shadow:0 8px 28px rgba(0,0,0,.18)!important}
        .skitem:hover{border-color:var(--acc)!important;transform:translateY(-2px)!important}
        .cert:hover{transform:translateY(-3px)!important;border-color:var(--acc)!important}
        .themeBtn:hover{background:var(--acc)!important;border-color:var(--acc)!important}
        .themeBtn:hover svg{stroke:var(--bg)!important}
        .projlink:hover{opacity:1!important;color:var(--acc)!important}
        @media(max-width:900px){.navlinks{display:none!important}.sp{padding:64px 20px!important}.hero{padding:88px 20px 44px!important}.aboutgrid{grid-template-columns:1fr!important}.cvgrid{grid-template-columns:1fr!important}.achgrid{grid-template-columns:1fr!important}.suggestions-grid{grid-template-columns:1fr!important}}
        @media print{nav,footer{display:none!important}section{padding:16px!important}}
      `}</style>
      <style>{`:root{--acc:${t.accent};--bg:${t.bg}}`}</style>

      {/* Grid bg */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: `linear-gradient(${t.gridColor} 1px,transparent 1px),linear-gradient(90deg,${t.gridColor} 1px,transparent 1px)`, backgroundSize: "60px 60px", pointerEvents: "none", zIndex: 0 }} />

      {/* ── NAV ── */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 52px", background: t.navBg, backdropFilter: "blur(18px)", borderBottom: `1px solid ${t.border}`, zIndex: 100, transition: "background .4s,border-color .4s", gap: "16px" }}>
        <span style={{ fontSize: "17px", fontWeight: "900", color: t.accent, letterSpacing: "4px", fontFamily: "Georgia,serif", flexShrink: 0 }}>SS</span>
        <div className="navlinks" style={{ display: "flex", gap: "18px", flex: 1, justifyContent: "center", flexWrap: "wrap" }}>
          {NAV_ITEMS.map(n => (
            <button key={n} onClick={() => go(n)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", padding: "4px 0", color: activeNav === n ? t.accent : t.textSub, borderBottom: `1px solid ${activeNav === n ? t.accent : "transparent"}`, transition: "color .2s,border-color .2s", fontFamily: "inherit" }}>{n}</button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
          <MechanicalClock theme={t} />
          <button className="themeBtn" onClick={() => setIsDark(!isDark)} title={isDark ? "Light Mode" : "Dark Mode"}
            style={{ background: t.bg2, border: `1px solid ${t.border}`, borderRadius: "50%", width: "36px", height: "36px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: t.accent, transition: "all .25s", flexShrink: 0 }}>
            {isDark ? <IconSun s={15} c={t.accent} /> : <IconMoon s={15} c={t.accent} />}
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="about" className="hero" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "100px 52px 60px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "11px", letterSpacing: "3px", color: t.accent, textTransform: "uppercase", marginBottom: "28px", padding: "6px 14px", border: `1px solid ${t.accent}45`, borderRadius: "2px", width: "fit-content" }}>
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: t.accent, display: "inline-block", animation: "pulse 2s infinite" }} />

        </div>
        {/* Profile Picture */}
        <div style={{ marginBottom: "28px", display: "inline-block", position: "relative" }}>
          <div style={{
            width: "130px", height: "130px", borderRadius: "50%",
            overflow: "hidden",
            boxShadow: `0 0 32px ${t.accent}30,0 0 64px ${t.accent}10`,
          }}>
            <img
              src="/profile.png"
              alt="Siddharth Sharan"
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
            />
          </div>
        </div>
        <h1 style={{ fontSize: "clamp(56px,11vw,124px)", fontWeight: "900", lineHeight: "0.87", letterSpacing: "-3px", marginBottom: "22px", fontFamily: "Georgia,'Times New Roman',serif" }}>
          Siddharth<br />
          <span style={{ color: "transparent", WebkitTextStroke: `2px ${t.accent}` }}>Sharan</span>
        </h1>
        <p style={{ fontSize: "15px", color: t.textSub, letterSpacing: "1px", marginBottom: "34px" }}>Cybersecurity Enthusiast &nbsp;·&nbsp; Mern Stack Developer &nbsp;·&nbsp; AI Explorer</p>
        <div style={{ display: "flex", gap: "10px", marginBottom: "26px", flexWrap: "wrap" }}>
          {[
            { href: "http://www.linkedin.com/in/sharan4sid", Icon: IconLinkedIn, label: "LinkedIn" },
            { href: "https://github.com/sharan4sid", Icon: IconGitHub, label: "GitHub" },
            { href: "mailto:itssharansid@gmail.com", Icon: IconMail, label: "Email" },
            { href: "tel:+917992374808", Icon: IconPhone, label: "+91 7992374808" },
          ].map(({ href, Icon, label }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
              className="pill" title={label}
              style={{ width: "42px", height: "42px", border: `1px solid ${t.border2}`, borderRadius: "50%", color: t.textSub, textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0.75, transition: "all .2s", background: t.bg2 }}>
              <Icon s={17} c="currentColor" />
            </a>
          ))}
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {["B.Tech CSE @ LPU", "Phagwara, Punjab", "8 GitHub Repos"].map(b => (
            <span key={b} style={{ fontSize: "11px", color: t.textMuted, letterSpacing: "1px", padding: "4px 12px", background: t.badgeBg, borderRadius: "2px", border: `1px solid ${t.border}` }}>{b}</span>
          ))}
        </div>
        <div style={{ position: "absolute", bottom: "40px", left: "52px", fontSize: "11px", color: t.textFaint, letterSpacing: "3px", animation: "floatDown 2.2s ease-in-out infinite" }}>scroll ↓</div>
      </section>

      {/* ── ABOUT ME ── */}
      <Section id="about-me" style={sp}>
        <div style={{ fontSize: "11px", color: t.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>01 — About Me</div>
        <h2 style={{ fontSize: "clamp(28px,5vw,50px)", fontWeight: "800", letterSpacing: "-1px", marginBottom: "44px", fontFamily: "Georgia,serif" }}>Who I Am</h2>
        <div className="aboutgrid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "52px", alignItems: "start" }}>
          {/* Bio paragraphs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            {[
              "I'm a Computer Science undergraduate at Lovely Professional University with a strong interest in cybersecurity and secure system development. I enjoy exploring how systems work, identifying potential vulnerabilities, and building applications with security in mind.",
              "I work with technologies like C++, Python, JavaScript, React, and Node.js, and use tools such as Nmap, Wireshark, Shodan, and SET to understand networks, analyze traffic, and study real-world security practices.",
              "Currently, I'm focused on developing projects that combine software development with cybersecurity principles, while continuously learning about network security and vulnerability assessment.",
            ].map((para, i) => (
              <p key={i} style={{ fontSize: "14px", color: t.textSub, lineHeight: "1.85", padding: "14px 18px", borderLeft: `3px solid ${i === 0 ? t.accent : t.border}`, background: i === 0 ? `${t.accent}08` : t.cardBg, borderRadius: "0 4px 4px 0" }}>{para}</p>
            ))}
            {/* Quick stats row */}
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginTop: "8px" }}>
              {[{ n: "3", l: "Live Projects" }, { n: "4", l: "Certifications" }, { n: "59+", l: "Git Commits" }, { n: "2026", l: "Graduating" }, { n: "8", l: "Repositories" }].map(({ n, l }) => (
                <div key={l} style={{ textAlign: "center", padding: "14px 18px", background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: "6px", flex: 1, minWidth: "70px" }}>
                  <div style={{ fontSize: "22px", fontWeight: "900", color: t.accent, fontFamily: "Georgia,serif" }}>{n}</div>
                  <div style={{ fontSize: "9.5px", color: t.textMuted, letterSpacing: "1px", marginTop: "3px" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Focus areas + CV */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ fontSize: "10px", color: t.accent, letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "4px" }}>Focus Areas</div>
            {[
              { Icon: IconShield, title: "Cybersecurity", desc: "Network security, vulnerability assessment, penetration testing with real-world tools" },
              { Icon: IconCode, title: "Secure Development", desc: "Building full-stack applications with security-first architecture and JWT auth" },
              { Icon: IconBrain, title: "AI & Generative Tech", desc: "Integrating LLMs, Google Genkit and GenAI into production applications" },
            ].map((item, i) => (
              <div key={i} style={{ padding: "16px 18px", background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: "6px", display: "flex", gap: "14px", alignItems: "flex-start", transition: "border-color .25s,transform .25s", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = t.accent; e.currentTarget.style.transform = "translateX(5px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.transform = "translateX(0)"; }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: `${t.accent}15`, border: `1px solid ${t.accent}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <item.Icon s={17} c={t.accent} />
                </div>
                <div>
                  <h4 style={{ fontSize: "13px", fontWeight: "700", color: t.text, marginBottom: "4px", fontFamily: "Georgia,serif" }}>{item.title}</h4>
                  <p style={{ fontSize: "11.5px", color: t.textSub, lineHeight: "1.5" }}>{item.desc}</p>
                </div>
              </div>
            ))}
            <div style={{ marginTop: "8px" }}>
              <CVPreview theme={t} />
            </div>
          </div>
        </div>
      </Section>

      {/* ── SKILLS ── */}
      <Section id="skills" style={sp}>
        <div style={{ fontSize: "11px", color: t.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>02 — Skills</div>
        <h2 style={{ fontSize: "clamp(28px,5vw,50px)", fontWeight: "800", letterSpacing: "-1px", marginBottom: "44px", fontFamily: "Georgia,serif" }}>Technical Arsenal</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
          {Object.entries(SKILLS).map(([cat, items]) => (
            <div key={cat} className="sk" style={{ padding: "26px", background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: "6px", transition: "transform .25s,box-shadow .25s,border-color .25s" }}>
              <div style={{ fontSize: "10px", color: t.accent, letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "18px" }}>{cat}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {items.map(s => (
                  <div key={s} className="skitem" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "7px", padding: "12px 10px", background: t.tagBg, border: `1px solid ${t.border2}`, borderRadius: "8px", minWidth: "80px", transition: "border-color .2s,transform .2s", cursor: "default", flex: "1 1 auto" }}>
                    <SkillIcon name={s} />
                    <span style={{ fontSize: "9.5px", color: t.textSub, letterSpacing: "0.3px", textAlign: "center", lineHeight: "1.3", maxWidth: "90px", overflowWrap: "break-word" }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── PROJECTS ── */}
      <Section id="projects" style={sp}>
        <div style={{ fontSize: "11px", color: t.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>03 — Projects</div>
        <h2 style={{ fontSize: "clamp(28px,5vw,50px)", fontWeight: "800", letterSpacing: "-1px", marginBottom: "44px", fontFamily: "Georgia,serif" }}>Selected Work</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          {PROJECTS.map((p, i) => (
            <div key={p.title}
              style={{ padding: "30px 34px", background: t.cardBg, border: `1px solid ${hovP === i ? p.color : t.border}`, borderLeft: `3px solid ${hovP === i ? p.color : t.border}`, borderRadius: "4px", transition: "border-color .3s,transform .3s,box-shadow .3s", transform: hovP === i ? "translateX(8px)" : "translateX(0)", boxShadow: hovP === i ? `0 4px 28px ${p.color}22` : "none", cursor: "default" }}
              onMouseEnter={() => setHovP(i)} onMouseLeave={() => setHovP(null)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "11px", letterSpacing: "2px", color: p.color }}>0{i + 1}</span>
                  <span style={{ fontSize: "20px", fontWeight: "700", color: t.text, fontFamily: "Georgia,serif", letterSpacing: "-0.5px" }}>{p.title}</span>
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <span style={{ fontSize: "11px", color: t.textFaint, letterSpacing: "1px" }}>{p.date}</span>
                  {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="projlink"
                    style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "10px", color: t.textMuted, textDecoration: "none", opacity: 0.7, transition: "all .2s", letterSpacing: "0.5px" }}>
                    <IconExternal s={12} c="currentColor" />Live
                  </a>}
                </div>
              </div>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" }}>
                {p.tech.map(tc => <span key={tc} style={{ padding: "3px 8px", border: `1px solid ${p.color}`, borderRadius: "2px", fontSize: "10px", letterSpacing: "0.8px", color: p.color, opacity: 0.82 }}>{tc}</span>)}
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "9px" }}>
                {p.desc.map((d, j) => <li key={j} style={{ fontSize: "13.5px", color: t.textSub, lineHeight: "1.65", paddingLeft: "14px", borderLeft: `2px solid ${t.border}` }}>{d}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* ── ACHIEVEMENTS ── */}
      <Section id="achievements" style={sp}>
        <div style={{ fontSize: "11px", color: t.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>04 — Achievements</div>
        <h2 style={{ fontSize: "clamp(28px,5vw,50px)", fontWeight: "800", letterSpacing: "-1px", marginBottom: "12px", fontFamily: "Georgia,serif" }}>Highlights</h2>
        <p style={{ fontSize: "13px", color: t.textMuted, marginBottom: "44px", letterSpacing: "0.5px" }}>Extracted from GitHub activity, deployed projects, professional profile, and cybersecurity platforms</p>
        <div className="achgrid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "18px" }}>
          {ACHIEVEMENTS.map((a, i) => (
            <div key={i}
              style={{ padding: "26px", background: t.cardBg, border: `1px solid ${hovA === i ? a.color : t.border}`, borderRadius: "8px", transition: "border-color .3s,transform .3s,box-shadow .3s", transform: hovA === i ? "translateY(-4px)" : "translateY(0)", boxShadow: hovA === i ? `0 12px 36px ${a.color}22` : "none", cursor: "default", position: "relative", overflow: "hidden" }}
              onMouseEnter={() => setHovA(i)} onMouseLeave={() => setHovA(null)}>
              {/* Accent top bar */}
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: hovA === i ? a.color : "transparent", transition: "background .3s" }} />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                <span style={{ fontSize: "28px", lineHeight: 1 }}>{a.icon}</span>
                {a.link && <a href={a.link} target="_blank" rel="noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "10px", color: t.textMuted, textDecoration: "none", opacity: 0.6, transition: "opacity .2s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity = "1"}
                  onMouseLeave={e => e.currentTarget.style.opacity = "0.6"}>
                  <IconExternal s={11} c="currentColor" />View
                </a>}
              </div>
              <h3 style={{ fontSize: "15px", fontWeight: "700", color: t.text, fontFamily: "Georgia,serif", marginBottom: "10px", lineHeight: "1.3" }}>{a.title}</h3>
              <p style={{ fontSize: "12.5px", color: t.textSub, lineHeight: "1.65", marginBottom: "16px" }}>{a.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {a.tags.map(tag => <span key={tag} style={{ fontSize: "9px", padding: "2px 8px", border: `1px solid ${a.color}55`, borderRadius: "2px", color: a.color, letterSpacing: "0.8px" }}>{tag}</span>)}
              </div>
            </div>
          ))}
        </div>

        {/* ── PLATFORM STATS ── */}
        <div style={{ marginTop: "52px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <span style={{ fontSize: "10px", color: t.accent, letterSpacing: "3px", textTransform: "uppercase", fontWeight: "700", whiteSpace: "nowrap" }}>Cybersecurity Platforms</span>
            <div style={{ flex: 1, height: "1px", background: `${t.accent}35` }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: "20px" }}>
            {PLATFORM_STATS.map((p, i) => (
              <div key={i} style={{ background: i === 0 ? "rgba(255,76,76,0.04)" : "rgba(159,239,0,0.04)", border: `1px solid ${p.color}30`, borderRadius: "10px", overflow: "hidden", transition: "border-color .3s,box-shadow .3s", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${p.color}80`; e.currentTarget.style.boxShadow = `0 8px 32px ${p.color}18`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = `${p.color}30`; e.currentTarget.style.boxShadow = "none"; }}>
                {/* Header */}
                <div style={{ padding: "20px 22px", borderBottom: `1px solid ${p.color}20`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    {p.logo}
                    <div>
                      <div style={{ fontSize: "16px", fontWeight: "800", color: p.color, fontFamily: "Georgia,serif", letterSpacing: "-0.3px" }}>{p.platform}</div>
                      <div style={{ fontSize: "10px", color: t.textMuted, letterSpacing: "1px", marginTop: "2px" }}>{p.username}</div>
                    </div>
                  </div>
                  <a href={p.link} target="_blank" rel="noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 12px", border: `1px solid ${p.color}`, borderRadius: "3px", fontSize: "9px", color: p.color, textDecoration: "none", letterSpacing: "1px", textTransform: "uppercase", fontWeight: "700", transition: "background .2s" }}
                    onMouseEnter={e => e.currentTarget.style.background = `${p.color}18`}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <IconExternal s={10} c={p.color} />Profile
                  </a>
                </div>
                {/* Rank Badge */}
                <div style={{ padding: "14px 22px", borderBottom: `1px solid ${p.color}15`, display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "20px" }}>{p.badge}</span>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: "700", color: t.text, fontFamily: "Georgia,serif" }}>{p.rank}</div>
                    <div style={{ fontSize: "9.5px", color: p.color, letterSpacing: "1px", marginTop: "2px" }}>{p.since}</div>
                  </div>
                </div>
                {/* Stats Grid */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: `${p.color}15` }}>
                  {p.stats.map((s, j) => (
                    <div key={j} style={{ padding: "14px 18px", background: t.cardBg }}>
                      <div style={{ fontSize: "17px", fontWeight: "900", color: p.color, fontFamily: "Georgia,serif", letterSpacing: "-0.5px" }}>{s.value}</div>
                      <div style={{ fontSize: "9px", color: t.textMuted, letterSpacing: "1px", marginTop: "3px", textTransform: "uppercase" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── TRAINING ── */}
      <Section id="training" style={sp}>
        <div style={{ fontSize: "11px", color: t.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>05 — Training</div>
        <h2 style={{ fontSize: "clamp(28px,5vw,50px)", fontWeight: "800", letterSpacing: "-1px", marginBottom: "44px", fontFamily: "Georgia,serif" }}>Experience</h2>
        <div style={{ padding: "34px 38px", background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: "6px", borderTop: `3px solid ${t.accent}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "26px", flexWrap: "wrap", gap: "8px" }}>
            <div>
              <h3 style={{ fontSize: "19px", fontWeight: "700", color: t.text, fontFamily: "Georgia,serif", marginBottom: "5px" }}>Full Stack Development</h3>
              <p style={{ fontSize: "12px", color: t.accent, letterSpacing: "1px" }}>Lovely Professional University</p>
            </div>
            <span style={{ fontSize: "11px", color: t.textMuted, letterSpacing: "1px" }}>Jun '25 – Jul '25</span>
          </div>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "13px" }}>
            {["Built scalable full-stack web applications using React, Node.js, Express, and MongoDB.", "Developed responsive and dynamic UIs, improving performance and load speed.", "Implemented secure REST APIs and optimised server-side logic for efficient data handling.", "Integrated MongoDB for structured data management, enhancing system reliability and scalability."].map((item, i) => (
              <li key={i} style={{ fontSize: "13.5px", color: t.textSub, lineHeight: "1.65", display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: t.accent, marginTop: "9px", flexShrink: 0 }} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── CERTIFICATES ── */}
      <Section id="certificates" style={sp}>
        <div style={{ fontSize: "11px", color: t.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>06 — Certificates</div>
        <h2 style={{ fontSize: "clamp(28px,5vw,50px)", fontWeight: "800", letterSpacing: "-1px", marginBottom: "44px", fontFamily: "Georgia,serif" }}>Credentials</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
          {CERTS.map((c, i) => (
            <div key={i} className="cert" style={{ padding: "26px", background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: "6px", display: "flex", flexDirection: "column", gap: "13px", transition: "transform .25s,border-color .25s" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: `${t.accent}18`, border: `1px solid ${t.accent}35`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px" }}>◈</div>
              <p style={{ fontSize: "13.5px", color: t.text, lineHeight: "1.5", flex: 1 }}>{c.name}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "10px", color: t.accent, letterSpacing: "1.5px", textTransform: "uppercase" }}>{c.org}</span>
                <span style={{ fontSize: "10px", color: t.textFaint, letterSpacing: "1px" }}>{c.date}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── EDUCATION ── */}
      <Section id="education" style={sp}>
        <div style={{ fontSize: "11px", color: t.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>07 — Education</div>
        <h2 style={{ fontSize: "clamp(28px,5vw,50px)", fontWeight: "800", letterSpacing: "-1px", marginBottom: "44px", fontFamily: "Georgia,serif" }}>Academic Background</h2>
        <div style={{ paddingLeft: "28px", position: "relative" }}>
          <div style={{ position: "absolute", left: "5px", top: "6px", bottom: "48px", width: "1px", background: t.border }} />
          {EDU.map((e, i) => (
            <div key={i} style={{ position: "relative", paddingLeft: "26px", paddingBottom: i < EDU.length - 1 ? "42px" : "0" }}>
              <div style={{ position: "absolute", left: "-8px", top: "5px", width: "14px", height: "14px", borderRadius: "50%", background: t.accent, border: `2.5px solid ${t.bg}`, boxShadow: `0 0 0 2px ${t.accent}` }} />
              <h3 style={{ fontSize: "17px", fontWeight: "700", color: t.text, fontFamily: "Georgia,serif", marginBottom: "5px" }}>{e.degree}</h3>
              <p style={{ fontSize: "12px", color: t.accent, letterSpacing: "0.5px", marginBottom: "9px" }}>{e.inst} — {e.loc}</p>
              <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: t.textMuted, letterSpacing: "1px" }}>{e.period}</span>
                <span style={{ fontSize: "11px", color: t.textSub, padding: "3px 10px", background: t.tagBg, borderRadius: "2px" }}>{e.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── CONTACT ── */}
      <Section id="contact" style={sp}>
        <div style={{ fontSize: "11px", color: t.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "10px" }}>08 — Contact</div>
        <h2 style={{ fontSize: "clamp(28px,5vw,50px)", fontWeight: "800", letterSpacing: "-1px", marginBottom: "44px", fontFamily: "Georgia,serif" }}>Get in Touch</h2>
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px", background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: "12px", boxShadow: `0 20px 50px rgba(0,0,0,0.2)` }}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ fontSize: "40px", marginBottom: "20px" }}>🚀</div>
              <h3 style={{ fontSize: "24px", color: t.accent, marginBottom: "10px", fontFamily: "Georgia,serif" }}>Thank You!</h3>
              <p style={{ color: t.textSub }}>Your message has been received. I'll get back to you soon!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }} className="suggestions-grid">
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "11px", color: t.textMuted, letterSpacing: "1px", textTransform: "uppercase" }}>Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: "6px", padding: "14px", color: t.text, fontFamily: "inherit", fontSize: "14px", outline: "none", transition: "border-color 0.3s" }}
                    onFocus={(e) => e.target.style.borderColor = t.accent}
                    onBlur={(e) => e.target.style.borderColor = t.border}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label style={{ fontSize: "11px", color: t.textMuted, letterSpacing: "1px", textTransform: "uppercase" }}>Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: "6px", padding: "14px", color: t.text, fontFamily: "inherit", fontSize: "14px", outline: "none", transition: "border-color 0.3s" }}
                    onFocus={(e) => e.target.style.borderColor = t.accent}
                    onBlur={(e) => e.target.style.borderColor = t.border}
                  />
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "11px", color: t.textMuted, letterSpacing: "1px", textTransform: "uppercase" }}>Your Message</label>
                <textarea
                  required
                  rows="5"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: "6px", padding: "14px", color: t.text, fontFamily: "inherit", fontSize: "14px", outline: "none", resize: "none", transition: "border-color 0.3s" }}
                  onFocus={(e) => e.target.style.borderColor = t.accent}
                  onBlur={(e) => e.target.style.borderColor = t.border}
                />
              </div>
              <button
                type="submit"
                style={{ padding: "16px", background: t.accent, color: "#000", border: "none", borderRadius: "6px", fontSize: "12px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", cursor: "pointer", transition: "transform 0.2s, opacity 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.9"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </Section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "52px 52px", borderTop: `1px solid ${t.border}`, textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginBottom: "20px" }}>
          {[
            { href: "http://www.linkedin.com/in/sharan4sid", Icon: IconLinkedIn, label: "LinkedIn" },
            { href: "https://github.com/sharan4sid", Icon: IconGitHub, label: "GitHub" },
            { href: "mailto:itssharansid@gmail.com", Icon: IconMail, label: "Email" },
          ].map(({ href, Icon, label }) => (
            <a key={href} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" title={label}
              style={{ color: t.textMuted, transition: "color .2s,transform .2s", display: "flex", alignItems: "center" }}
              onMouseEnter={e => { e.currentTarget.style.color = t.accent; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = t.textMuted; e.currentTarget.style.transform = "translateY(0)"; }}>
              <Icon s={20} c="currentColor" />
            </a>
          ))}
        </div>
        <p style={{ fontSize: "13px", color: t.textMuted, marginBottom: "6px" }}>Designed & Built by <span style={{ color: t.accent }}>Siddharth Sharan</span></p>
        <p style={{ fontSize: "10.5px", color: t.textFaint, letterSpacing: "1px" }}>itssharansid@gmail.com · +91 7992374808</p>
      </footer>
    </div>
  );
}
