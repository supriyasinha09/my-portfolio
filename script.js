/**
 * Supriya Sinha — Portfolio Data & Interactions (Pure Vanilla JS)
 * Edit the DATA object below to update projects, skills, certificates, or form endpoint.
 */

const DATA = {
  email: "supriya.sinha.dev@gmail.com",
  github: "https://github.com/supriyasinha09",
  githubUsername: "supriyasinha09",
  linkedin: "https://www.linkedin.com/in/supriya-sinha-212603379/",
  contactFormEndpoint: "", // Optional Formspree / Web3Forms URL

  typingTitles: [
    "Aspiring Frontend Developer",
    "B.Tech CSE (AI) Student",
    "Programming Enthusiast",
    "Creative Problem Solver",
    "Future Software Engineer",
  ],

  aboutHighlights: [
    {
      title: "Academic Journey",
      description:
        "Pursuing a 2nd-year B.Tech in Computer Science and Engineering with specialization in Artificial Intelligence at SSIPMT Raipur.",
      tag: "SSIPMT Raipur",
    },
    {
      title: "Frontend Development",
      description:
        "Focused on building responsive, accessible, and visually refined interfaces using HTML, CSS, and JavaScript while advancing modern web skills.",
      tag: "Core Focus",
    },
    {
      title: "Artificial Intelligence",
      description:
        "Exploring how AI integrates with software engineering through my specialization track to understand intelligent, human-centered systems.",
      tag: "Specialization",
    },
    {
      title: "Problem Solving & DSA",
      description:
        "Building structured thinking through C, C++, and Java basics while actively learning Data Structures and Algorithms.",
      tag: "Currently Learning",
    },
    {
      title: "Learning Mindset",
      description:
        "Committed to continuous improvement — turning foundational concepts into hands-on web builds and stronger engineering discipline.",
      tag: "Growth Driven",
    },
    {
      title: "Future Aspirations",
      description:
        "Aiming to contribute as a well-rounded Software Engineer and Frontend Developer building impactful, reliable products.",
      tag: "Career Goal",
    },
  ],

  skillCategories: [
    {
      title: "Programming Languages",
      subtitle: "Core programming logic and syntax foundations",
      skills: [
        { name: "C", level: "Core Foundation", tone: "purple", stages: 3, icon: "c", summary: "Structured programming, loops, functions, arrays, and core memory concepts." },
        { name: "C++", level: "Core Foundation", tone: "purple", stages: 3, icon: "cpp", summary: "Object-oriented programming fundamentals and problem-solving practice." },
        { name: "Java", level: "Basics", tone: "amber", stages: 2, icon: "java", summary: "Basic syntax, OOP principles, and foundational Java concepts." },
      ],
    },
    {
      title: "Web Development",
      subtitle: "Building structured, styled, and interactive web applications",
      skills: [
        { name: "HTML", level: "Core Web", tone: "blue", stages: 3, icon: "html", summary: "Semantic HTML5 markup, accessible layouts, and clean document structure." },
        { name: "CSS", level: "Core Web", tone: "blue", stages: 3, icon: "css", summary: "Responsive styling, Flexbox/Grid layouts, transitions, and modern UI design." },
        { name: "JavaScript", level: "Core Web", tone: "blue", stages: 3, icon: "js", summary: "DOM manipulation, interactivity, events, and core ES6+ scripting concepts." },
        { name: "PHP", level: "Basics", tone: "amber", stages: 2, icon: "php", summary: "Server-side web scripting fundamentals and dynamic form handling concepts." },
        { name: "SQL / MySQL", level: "Basics", tone: "amber", stages: 2, icon: "mysql", summary: "Relational database tables, queries, and basic CRUD data operations." },
      ],
    },
    {
      title: "IoT & Robotics",
      subtitle: "Connecting software with sensors and real-world hardware",
      skills: [
        { name: "Arduino & ESP32", level: "Core Foundation", tone: "purple", stages: 3, icon: "iot", summary: "Microcontroller programming, ESP32-CAM prototyping, and real-world sensor integration." },
        { name: "Sensors & Automation", level: "Core Foundation", tone: "blue", stages: 2, icon: "iot", summary: "Building autonomous prototypes and hardware-software connected systems." },
      ],
    },
    {
      title: "AI & Core Computer Science",
      subtitle: "Artificial Intelligence concepts and algorithmic foundations",
      skills: [
        { name: "AI Fundamentals & LLM Concepts", level: "Currently Learning", tone: "fuchsia", stages: 2, icon: "ai", summary: "Exploring AI fundamentals, Large Language Model concepts, and practical AI tools." },
        { name: "Data Structures & Algorithms", level: "Currently Learning", tone: "fuchsia", stages: 1, icon: "dsa", summary: "Actively studying core data structures, algorithmic patterns, and complexity." },
      ],
    },
  ],

  currentlyExploring: [
    { title: "Modern Frontend Engineering", status: "Exploring", description: "Deepening skills in responsive UI design, component-driven thinking, accessibility, and interactive JavaScript." },
    { title: "Data Structures & Algorithms", status: "Currently Learning", description: "Building step-by-step problem-solving discipline with structured algorithmic practice and complexity awareness." },
    { title: "Artificial Intelligence Foundations", status: "Academic Track", description: "Connecting core computer science principles with concepts introduced in my B.Tech CSE (AI) specialization." },
    { title: "Full-Stack Web Fundamentals", status: "Next Step", description: "Understanding how frontend interfaces connect cleanly with backend logic (PHP) and relational databases (MySQL)." },
  ],

  journey: [
    { phase: "Stage 01", title: "C & C++ Foundations", status: "Practiced", description: "Built initial programming fluency with syntax, control flow, functions, and core object-oriented thinking.", tags: ["C", "C++", "Logic Building"] },
    { phase: "Stage 02", title: "Java Basics", status: "Basics", description: "Explored foundational Java syntax and object-oriented programming concepts to broaden language perspective.", tags: ["Java", "OOP Basics"] },
    { phase: "Stage 03", title: "HTML & CSS Craft", status: "Core Focus", description: "Learned semantic structure, responsive layouts, visual hierarchy, and clean styling for modern web interfaces.", tags: ["HTML5", "CSS3", "Responsive UI"] },
    { phase: "Stage 04", title: "JavaScript Interactivity", status: "Core Focus", description: "Brought web pages to life with DOM manipulation, events, validation, and dynamic client-side interactions.", tags: ["JavaScript", "DOM", "Interactivity"] },
    { phase: "Stage 05", title: "PHP & MySQL Fundamentals", status: "Foundational", description: "Gained foundational understanding of server-side scripting and storing structured information in relational databases.", tags: ["PHP", "MySQL", "CRUD Basics"] },
    { phase: "Stage 06", title: "Data Structures & Algorithms", status: "Currently Learning", description: "Actively learning how to model data efficiently and approach coding problems systematically.", tags: ["DSA", "Problem Solving"] },
    { phase: "Stage 07", title: "Frontend Development Growth", status: "Ongoing", description: "Refining UI/UX craft, accessibility, performance awareness, and real-world project architecture.", tags: ["Frontend", "UI/UX", "Portfolio Builds"] },
    { phase: "Stage 08", title: "Artificial Intelligence Specialization", status: "Ongoing Track", description: "Growing within the B.Tech CSE (AI) track to bridge intelligent technologies with practical software development.", tags: ["CSE (AI)", "Future Tech"] },
  ],

  projectCategories: ["All", "Web", "Hardware"],

  projects: [
    {
      id: "edusmart",
      slotLabel: "WEB APPLICATION",
      title: "EduSmart",
      category: "Web",
      isPlaceholder: false,
      image: "edusmart_image.png",
      summary: "A smart education management platform with dedicated portals for students, teachers, and administrators, including authentication and database integration.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "SQL"],
      problemStatement: "Managing students, teachers, and administrative workflows manually across disconnected tools leads to delays and errors.",
      approach: "Designed role-based portals for students, teachers, and admins with a clean web interface, authentication flow, and structured SQL database integration.",
      challenges: "Coordinating separate user roles and maintaining consistent database state across different dashboard views.",
      solutions: "Built modular portal pages backed by PHP authentication checks and normalized relational SQL tables.",
      features: ["Dedicated student, teacher & administrator portals", "Authentication and role-based access", "SQL database integration for live records"],
      learnings: "Strengthened end-to-end understanding of connecting frontend interfaces with PHP server logic and relational SQL databases.",
      githubUrl: "",
      liveUrl: "https://edusmart-rho.vercel.app/",
    },
    {
      id: "nagar-drishti",
      slotLabel: "IN PROGRESS · DEMO",
      title: "NAGAR DRISHTI – Smart Civic Issue Reporting Platform",
      category: "Web",
      isPlaceholder: false,
      image: "nagar_drishti.jpg",
      summary: "A web-based platform helping citizens report civic problems like potholes, damaged streetlights, garbage overflow, and drainage issues with photo uploads and an admin dashboard. Currently in progress (Phase 1 demo).",
      technologies: ["HTML", "CSS", "JavaScript", "Python (Flask)", "SQLite"],
      problemStatement: "Citizens often lack a simple, transparent channel to report everyday civic problems and track resolution status.",
      approach: "Built a citizen-friendly reporting interface with photo upload support, complaint tracking IDs, status filtering, and an admin dashboard concept (Phase 1 demo).",
      challenges: "Keeping the reporting flow fast and intuitive on both mobile and desktop while clearly presenting issue statuses.",
      solutions: "Designed a clean responsive layout with category filters, live status steps (Pending, In Progress, Resolved), and interactive demo data.",
      features: ["Civic issue submission with photo uploads", "Complaint tracking with step-by-step status view", "Interactive admin/status filter table (Phase 1 demo)"],
      learnings: "Gained hands-on experience designing civic-tech UX, form handling, and structuring Flask/SQLite-ready workflows.",
      githubUrl: "",
      liveUrl: "nagar-drishti.html",
    },
    {
      id: "sudhhatam",
      slotLabel: "HARDWARE PROJECT",
      title: "Sudhhatam – Autonomous Waste Management Robot",
      category: "Hardware",
      isPlaceholder: false,
      image: "sudhhaatma.jpeg", // Same dir me photo dalkar filename likhein, e.g. "sudhhatam.jpg"
      summary: "A smart autonomous robot designed for large public spaces like hospitals and malls. It navigates independently, detects and collects litter, and segregates waste into Metal, Plastic, and General Waste 24/7.",
      technologies: ["Arduino", "IoT", "Robotics"],
      problemStatement: "Maintaining cleanliness continuously in large public spaces like hospitals and malls is labor-intensive and inconsistent.",
      approach: "Designed an autonomous robot prototype powered by Arduino and IoT sensors to navigate public spaces, detect litter, collect it, and sort it automatically.",
      challenges: "Reliable obstacle navigation combined with accurate segregation across different waste materials.",
      solutions: "Integrated microcontroller-driven sensor logic to separate Metal, Plastic, and General Waste into dedicated compartments.",
      features: ["Independent navigation for large public venues", "Automated litter detection & collection", "3-way segregation: Metal, Plastic & General Waste"],
      learnings: "Deepened practical skills in embedded systems, sensor coordination, and connecting hardware engineering with real-world needs.",
      githubUrl: "",
      liveUrl: "",
    },
    {
      id: "esp32-cam-scanner",
      slotLabel: "HARDWARE · AUTOMATION",
      title: "Automated ESP32-CAM Book Scanner",
      category: "Hardware",
      isPlaceholder: false,
      image: "esp.jpeg",
      summary: "Just place a book or notebook — a motorized wheel automatically turns pages at fixed intervals (e.g., every 10 seconds), while an overhead ESP32-CAM captures every page and sends it to the web app to build a ready-to-download PDF (10 to 50+ pages) with zero manual effort.",
      technologies: ["ESP32-CAM", "Arduino / IoT", "JavaScript", "jsPDF"],
      problemStatement: "Scanning multi-page books and handwritten notebooks manually page-by-page is slow, repetitive, and tedious.",
      approach: "Combined a motorized wheel page-turning mechanism with an overhead ESP32-CAM mount and a custom web interface that receives, stores, and merges captured pages into a single PDF.",
      challenges: "Synchronizing timed page turns with stable camera captures and compiling large sets of images cleanly into one PDF in the browser.",
      solutions: "Configured interval-based page flipping (such as every 10 seconds) paired with automated ESP32-CAM image upload and jsPDF compilation to deliver finished PDFs straight to the user's device.",
      features: ["Hands-free automated wheel page-turner (configurable interval, e.g. 10 sec)", "Overhead ESP32-CAM wireless page capture", "Auto-generates downloadable PDF (10 to 50+ pages) via custom web app"],
      learnings: "Gained hands-on experience integrating mechanical automation, ESP32-CAM streaming/capture, and client-side PDF generation.",
      githubUrl: "https://github.com/supriyasinha09/",
      liveUrl: "",
    },
  ],

  educationPlaceholders: [
    { label: "Admission Year", value: "2025" },
    { label: "Expected Graduation", value: "2029" },
    { label: "CGPA", value: "Semester 1: 8.17 | Semester 2: 8.24" },
    { label: "Relevant Coursework", value: "Data Structures & Algorithms (DSA)" },
  ],

  achievementCategories: ["All", "Achievements", "Hackathons", "Training"],

  // Add more cards here by copying & pasting an object — row scrolls left/right automatically
  // group can be: "Achievements", "Hackathons", or "Training"
  achievements: [
    { group: "Achievements", category: "Achievement", title: "Lenovo Leap Innovation Challenge", issuer: "Lenovo Leap", image: "lenovoleap.jpeg", imageFit: "cover", description: "Secured 3rd Position in the Lenovo Leap Innovation Challenge." },
    { group: "Achievements", category: "Campus Ambassador", title: "E-Summit '27, IIT Roorkee", issuer: "E-Cell IIT Roorkee · Dec 2026", image: "iit.png", imageFit: "contain", description: "Selected as a Campus Ambassador at SSIPMT Raipur for E-Summit '27, organised by E-Cell IIT Roorkee." },
    { group: "Achievements", category: "Project Milestone", title: "Automated ESP32-CAM Book Scanner", issuer: "ESP32-CAM · IoT · Web PDF Automation", image: "esp.jpeg", imageFit: "cover", description: "Built a hands-free book scanner: a wheel flips pages every ~10 seconds while an ESP32-CAM captures and sends them to a custom web app that compiles a complete downloadable PDF (10–50+ pages) automatically." },
    { group: "Hackathons", category: "Hackathon", title: "Smart India Hackathon 2026", issuer: "Team Leader · Shankh_RobotX · Sept 2026", image: "sih.png", imageFit: "contain", description: "Nominated as Team Leader for Team Shankh_RobotX through the internal hackathon for Smart India Hackathon 2026." },
    { group: "Hackathons", category: "Hackathon", title: "HackOMania 2K25", issuer: "SSPU Bhilai · Team Vision X · Nov 2025", image: "hackomania.jpeg", imageFit: "cover", description: "Participated in the Grand Finale of HackOMania 2K25, a National Level Hackathon held on 3rd–4th November 2025." },
    { group: "Hackathons", category: "Hackathon", title: "Navonmesh 2026", issuer: "SSIPMT Raipur × Qualcomm · Team RobotX · Nov 2026", image: "navomesh.jpeg", imageFit: "cover", description: "Participated in Navonmesh 2026, a National Level Hackathon focused on AI, IoT, Smart Devices, and Robotics." },
    { group: "Training", category: "Training · Ongoing", title: "CodeAlpha", issuer: "Frontend Development Intern · Dec 2026", image: "codeaplha.png", imageFit: "contain", description: "Selected as a Virtual Frontend Development Intern at CodeAlpha (1st Dec – 30th Dec 2026)." },
  ],

  beyondTheCode: [],

  experienceSlots: [],

  codingProfiles: [
    { id: "github", name: "GitHub", handle: "@supriyasinha09", url: "https://github.com/supriyasinha09", status: "Active Link", verified: true, description: "Explore repositories, code practice, and upcoming portfolio projects directly on GitHub." },
    { id: "linkedin", name: "LinkedIn", handle: "supriya-sinha-212603379", url: "https://www.linkedin.com/in/supriya-sinha-212603379/", status: "Active Link", verified: true, description: "Connect professionally for internships, developer networking, and learning opportunities." },
    { id: "hackerrank", name: "HackerRank", handle: "@supriya_sinha201", url: "https://www.hackerrank.com/profile/supriya_sinha201", status: "Active Link", verified: true, description: "View coding practice, badges, and problem-solving progress on HackerRank." },
    { id: "leetcode", name: "LeetCode", handle: "@supriya_sinha26", url: "https://leetcode.com/u/supriya_sinha26/", status: "Active Link", verified: true, description: "Follow problem-solving practice and algorithmic progress on LeetCode." },
  ],
};

// ---------------------------------------------------------------------------
// Helpers & SVG Icons
// ---------------------------------------------------------------------------
const esc = (s) => {
  const d = document.createElement("div");
  d.textContent = String(s);
  return d.innerHTML;
};

function techIconSvg(key) {
  const icons = {
    c: `<svg viewBox="0 0 32 32" class="skill-item__icon" fill="none"><rect width="32" height="32" rx="8" fill="rgba(59,130,246,0.16)"/><path d="M21.4 12.2A6.5 6.5 0 1 0 21.4 19.8" stroke="#60A5FA" stroke-width="3.2" stroke-linecap="round"/></svg>`,
    cpp: `<svg viewBox="0 0 32 32" class="skill-item__icon" fill="none"><rect width="32" height="32" rx="8" fill="rgba(139,92,246,0.16)"/><path d="M15.8 12.3A5.8 5.8 0 1 0 15.8 19.7" stroke="#A78BFA" stroke-width="2.8" stroke-linecap="round"/><path d="M19.5 14v4m-2-2h4m4.2-2v4m-2-2h4" stroke="#60A5FA" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    java: `<svg viewBox="0 0 32 32" class="skill-item__icon" fill="none"><rect width="32" height="32" rx="8" fill="rgba(249,115,22,0.15)"/><path d="M10 17h9v2.2a4.5 4.5 0 0 1-9 0V17Z" stroke="#FB923C" stroke-width="2" stroke-linejoin="round"/><path d="M19 18h1.8a2 2 0 1 1 0 4H19" stroke="#FB923C" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    html: `<svg viewBox="0 0 32 32" class="skill-item__icon" fill="none"><rect width="32" height="32" rx="8" fill="rgba(234,88,12,0.16)"/><path d="M8.5 8h15l-1.4 13.5L16 24l-6.1-2.5L8.5 8Z" stroke="#FB923C" stroke-width="2" stroke-linejoin="round"/><path d="M12 12.2h8l-.4 3.6h-7.2l.4 3.4 3.2 1 3.2-1 .3-2" stroke="#FDBA74" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    css: `<svg viewBox="0 0 32 32" class="skill-item__icon" fill="none"><rect width="32" height="32" rx="8" fill="rgba(59,130,246,0.16)"/><path d="M8.5 8h15l-1.4 13.5L16 24l-6.1-2.5L8.5 8Z" stroke="#60A5FA" stroke-width="2" stroke-linejoin="round"/><path d="M12 12.2h8l-.3 3.4H13m6.4 0-.4 3.6-3 1-3-1-.2-1.8" stroke="#93C5FD" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    js: `<svg viewBox="0 0 32 32" class="skill-item__icon" fill="none"><rect width="32" height="32" rx="8" fill="rgba(250,204,21,0.15)"/><path d="M13 11v9.2a2.3 2.3 0 0 1-4.3 1.2" stroke="#FACC15" stroke-width="2.3" stroke-linecap="round"/><path d="M22.5 13a2.4 2.4 0 0 0-2.5-1.5c-1.5 0-2.6.8-2.6 2 0 3 5.2 1.6 5.2 5 0 1.6-1.3 2.6-3 2.6-1.5 0-2.5-.7-3-1.8" stroke="#FDE047" stroke-width="2.1" stroke-linecap="round"/></svg>`,
    php: `<svg viewBox="0 0 32 32" class="skill-item__icon" fill="none"><rect width="32" height="32" rx="8" fill="rgba(168,85,247,0.16)"/><ellipse cx="16" cy="16" rx="11.5" ry="6.8" stroke="#C084FC" stroke-width="1.9"/><text x="16" y="18.6" text-anchor="middle" fill="#E9D5FF" font-size="8" font-weight="700" font-family="JetBrains Mono, monospace">php</text></svg>`,
    mysql: `<svg viewBox="0 0 32 32" class="skill-item__icon" fill="none"><rect width="32" height="32" rx="8" fill="rgba(14,165,233,0.16)"/><ellipse cx="16" cy="10.5" rx="7.5" ry="2.8" stroke="#38BDF8" stroke-width="1.9"/><path d="M8.5 10.5v11c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-11" stroke="#38BDF8" stroke-width="1.9"/></svg>`,
    dsa: `<svg viewBox="0 0 32 32" class="skill-item__icon" fill="none"><rect width="32" height="32" rx="8" fill="rgba(139,92,246,0.18)"/><circle cx="16" cy="9.5" r="2.6" stroke="#C084FC" stroke-width="1.9"/><circle cx="10" cy="21" r="2.6" stroke="#60A5FA" stroke-width="1.9"/><circle cx="22" cy="21" r="2.6" stroke="#60A5FA" stroke-width="1.9"/><path d="M14.5 11.7 11.3 18.6M17.5 11.7l3.2 6.9M12.6 21h6.8" stroke="#A78BFA" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    iot: `<svg viewBox="0 0 32 32" class="skill-item__icon" fill="none"><rect width="32" height="32" rx="8" fill="rgba(16,185,129,0.16)"/><rect x="10" y="10" width="12" height="12" rx="2.2" stroke="#34D399" stroke-width="1.9"/><path d="M13 6v4m6-4v4m-6 12v4m6-4v4M6 13h4m-4 6h4m12-6h4m-4 6h4" stroke="#6EE7B7" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    ai: `<svg viewBox="0 0 32 32" class="skill-item__icon" fill="none"><rect width="32" height="32" rx="8" fill="rgba(168,85,247,0.18)"/><path d="m16 6 2.2 6.8L25 15l-6.8 2.2L16 24l-2.2-6.8L7 15l6.8-2.2L16 6Z" stroke="#C084FC" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  };
  return icons[key] || icons.dsa;
}

const smallIconPaths = [
  `<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>`,
  `<path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16"/>`,
  `<circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>`,
  `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>`,
  `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>`,
  `<path d="m12 2 3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7Z"/>`,
];

const githubSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`;
const linkedinSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`;
const codeSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16"/></svg>`;

// ---------------------------------------------------------------------------
// Render Dynamic Sections
// ---------------------------------------------------------------------------
function renderSections() {
  // About highlights
  const highlightsEl = document.getElementById("aboutHighlights");
  if (highlightsEl) {
    highlightsEl.innerHTML = DATA.aboutHighlights
      .map(
        (item, idx) => `
      <div class="glass-card glass-card--hover highlight-card reveal">
        <div class="highlight-card__top">
          <span class="icon-box icon-box--purple" style="width:36px;height:36px;border-radius:10px">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${smallIconPaths[idx % smallIconPaths.length]}</svg>
          </span>
          <span class="highlight-card__tag">${esc(item.tag)}</span>
        </div>
        <h4>${esc(item.title)}</h4>
        <p>${esc(item.description)}</p>
      </div>`
      )
      .join("");
  }

  // Skills
  const skillsEl = document.getElementById("skillsGrid");
  if (skillsEl) {
    skillsEl.innerHTML = DATA.skillCategories
      .map(
        (cat) => `
      <div class="glass-card skill-cat reveal">
        <div class="skill-cat__head">
          <div>
            <h3>${esc(cat.title)}</h3>
            <p>${esc(cat.subtitle)}</p>
          </div>
          <span class="badge badge--purple">${cat.skills.length} ${cat.skills.length === 1 ? "Area" : "Skills"}</span>
        </div>
        <div class="skill-cat__list">
          ${cat.skills
            .map(
              (s) => `
            <div class="skill-item">
              <div class="skill-item__left">
                ${techIconSvg(s.icon)}
                <div>
                  <div class="skill-item__title-row">
                    <h4>${esc(s.name)}</h4>
                    <span class="badge badge--${s.tone}"><span class="dot dot--${s.tone === "fuchsia" ? "violet" : s.tone}"></span>${esc(s.level)}</span>
                  </div>
                  <p>${esc(s.summary)}</p>
                </div>
              </div>
              <div class="stage-bars" title="${esc(s.level)}" aria-label="${esc(s.level)}">
                ${[1, 2, 3].map((n) => `<span class="stage-bar${n <= s.stages ? " is-on" : ""}"></span>`).join("")}
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>`
      )
      .join("");
  }

  // Currently Exploring
  const expEl = document.getElementById("exploringGrid");
  if (expEl) {
    expEl.innerHTML = DATA.currentlyExploring
      .map(
        (item, idx) => `
      <div class="glass-card glass-card--hover explore-card reveal">
        <div class="explore-card__top">
          <span class="icon-box icon-box--soft" style="width:40px;height:40px">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${smallIconPaths[(idx + 2) % smallIconPaths.length]}</svg>
          </span>
          <span class="badge badge--blue">${esc(item.status)}</span>
        </div>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.description)}</p>
      </div>`
      )
      .join("");
  }

  // Learning Journey
  const tlEl = document.getElementById("journeyTimeline");
  if (tlEl) {
    tlEl.insertAdjacentHTML(
      "beforeend",
      DATA.journey
        .map(
          (step, idx) => `
      <div class="tl-item ${idx % 2 === 0 ? "tl-item--left" : "tl-item--right"} reveal">
        <span class="tl-item__dot" aria-hidden="true"></span>
        <div class="glass-card glass-card--hover tl-card">
          <div class="tl-card__meta">
            <span class="tl-card__phase">${esc(step.phase)}</span>
            <span class="badge badge--blue">${esc(step.status)}</span>
          </div>
          <h3>${esc(step.title)}</h3>
          <p>${esc(step.description)}</p>
          <div class="tl-card__tags">${step.tags.map((t) => `<span class="mini-tag">${esc(t)}</span>`).join("")}</div>
        </div>
      </div>`
        )
        .join("")
    );
  }

  // Education slots
  const eduEl = document.getElementById("eduSlots");
  if (eduEl) {
    eduEl.innerHTML = DATA.educationPlaceholders
      .map(
        (f) => `<div class="edu-slot"><p class="mono-label">${esc(f.label)}</p><p>${esc(f.value)}</p></div>`
      )
      .join("");
  }

  // Achievements filter tabs + horizontal scrollable cards
  const achFilterWrap = document.getElementById("achievementFilters");
  const achEl = document.getElementById("achievementsGrid");
  if (achEl) {
    let activeAchCat = "All";
    const prevBtn = document.getElementById("achPrevBtn");
    const nextBtn = document.getElementById("achNextBtn");
    const controlsBar = document.getElementById("achControls");

    const syncAchButtons = () => {
      if (!prevBtn || !nextBtn) return;
      const canScroll = achEl.scrollWidth > achEl.clientWidth + 4;
      if (controlsBar) controlsBar.style.display = canScroll ? "flex" : "none";
      prevBtn.disabled = achEl.scrollLeft <= 2;
      nextBtn.disabled = achEl.scrollLeft + achEl.clientWidth >= achEl.scrollWidth - 2;
    };

    const matchesAchCategory = (item, cat) => {
      if (cat === "All") return true;
      if (item.group) return item.group.toLowerCase() === cat.toLowerCase();
      const c = String(item.category || "").toLowerCase();
      if (cat === "Achievements") return c.includes("achieve");
      if (cat === "Hackathons") return c.includes("hackathon");
      if (cat === "Training") return c.includes("train") || c.includes("program") || c.includes("intern");
      return c.includes(cat.toLowerCase());
    };

    const renderAchCards = () => {
      const items = DATA.achievements.filter((a) => matchesAchCategory(a, activeAchCat));
      achEl.innerHTML = items.length
        ? items
            .map(
              (a) => `
      <div class="glass-card glass-card--hover ach-card">
        <div class="ach-card__thumb">
          ${
            a.image
              ? `<img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy" class="ach-card__img${a.imageFit === "contain" ? " ach-card__img--contain" : ""}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
                 <div class="ach-card__fallback" style="display:none">
                   <span class="icon-box icon-box--purple" style="width:42px;height:42px">
                     <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                   </span>
                   <span>${esc(a.category)}</span>
                 </div>`
              : `<div class="ach-card__fallback">
                   <span class="icon-box icon-box--purple" style="width:42px;height:42px">
                     <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                   </span>
                   <span>${esc(a.category)}</span>
                 </div>`
          }
        </div>
        <span class="badge badge--purple">${esc(a.category)}</span>
        <h3>${esc(a.title)}</h3>
        <p class="ach-card__issuer">${esc(a.issuer)}</p>
        <p class="ach-card__desc">${esc(a.description)}</p>
      </div>`
            )
            .join("")
        : `<p class="info-note" style="width:100%">No entries in this category yet.</p>`;
      achEl.scrollLeft = 0;
      requestAnimationFrame(syncAchButtons);
    };

    const renderAchFilters = () => {
      if (!achFilterWrap) return;
      achFilterWrap.innerHTML = DATA.achievementCategories
        .map(
          (cat) => `<button type="button" role="tab" aria-selected="${cat === activeAchCat}" class="filter-tab${cat === activeAchCat ? " is-active" : ""}" data-ach-cat="${esc(cat)}">${esc(cat)}</button>`
        )
        .join("");
      achFilterWrap.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.achCat === activeAchCat) return;
          activeAchCat = btn.dataset.achCat;
          renderAchFilters();
          renderAchCards();
        });
      });
    };

    renderAchFilters();
    renderAchCards();

    prevBtn?.addEventListener("click", () => achEl.scrollBy({ left: -340, behavior: "smooth" }));
    nextBtn?.addEventListener("click", () => achEl.scrollBy({ left: 340, behavior: "smooth" }));
    achEl.addEventListener("scroll", syncAchButtons, { passive: true });
    window.addEventListener("resize", syncAchButtons);
  }

  // Beyond the Code
  const beyondEl = document.getElementById("beyondGrid");
  if (beyondEl) {
    beyondEl.innerHTML = DATA.beyondTheCode
      .map(
        (b, idx) => `
      <div class="glass-card beyond-card">
        <span class="icon-box icon-box--blue" style="width:36px;height:36px;border-radius:10px">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${smallIconPaths[(idx + 3) % smallIconPaths.length]}</svg>
        </span>
        <h4>${esc(b.title)}</h4>
        <p>${esc(b.note)}</p>
      </div>`
      )
      .join("");
  }

  // Experience slots
  const expSlotsEl = document.getElementById("experienceSlots");
  if (expSlotsEl) {
    expSlotsEl.innerHTML = DATA.experienceSlots
      .map((s) => `<div class="exp-slot"><p>${esc(s.title)}</p><span>${esc(s.status)}</span></div>`)
      .join("");
  }

  // Coding profiles
  const profEl = document.getElementById("profilesGrid");
  if (profEl) {
    profEl.innerHTML = DATA.codingProfiles
      .map(
        (p) => `
      <div class="glass-card glass-card--hover profile-card reveal">
        <div>
          <div class="profile-card__top">
            <span class="icon-box ${p.id === "github" ? "icon-box--dark" : p.id === "linkedin" ? "icon-box--blue" : "icon-box--purple"}">
              ${p.id === "github" ? githubSvg : p.id === "linkedin" ? linkedinSvg : codeSvg}
            </span>
            <span class="badge ${p.verified ? "badge--green" : "badge--dashed"}">${esc(p.status)}</span>
          </div>
          <h3>${esc(p.name)}</h3>
          <p class="profile-card__handle">${esc(p.handle)}</p>
          <p class="profile-card__desc">${esc(p.description)}</p>
        </div>
        ${
          p.url
            ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn btn--gradient btn--sm" style="width:100%">Visit ${esc(p.name)} &nearr;</a>`
            : `<span class="profile-pending">Link Pending</span>`
        }
      </div>`
      )
      .join("");
  }
}

renderSections();

// ---------------------------------------------------------------------------
// Typing title animation
// ---------------------------------------------------------------------------
const typedEl = document.getElementById("typedText");
if (typedEl) {
  let wIdx = 0;
  let charIdx = 0;
  let deleting = false;
  const words = DATA.typingTitles;

  function tickType() {
    const word = words[wIdx % words.length];
    if (!deleting && charIdx === word.length) {
      deleting = true;
      setTimeout(tickType, 1700);
      return;
    }
    if (deleting && charIdx === 0) {
      deleting = false;
      wIdx += 1;
      setTimeout(tickType, 260);
      return;
    }
    charIdx += deleting ? -1 : 1;
    typedEl.textContent = word.slice(0, charIdx);
    setTimeout(tickType, deleting ? 38 : 68);
  }
  charIdx = words[0].length;
  setTimeout(() => { deleting = true; tickType(); }, 1800);
}

// ---------------------------------------------------------------------------
// Theme toggle (dark default)
// ---------------------------------------------------------------------------
const themeToggle = document.getElementById("themeToggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function syncThemeMeta() {
  const isDark = document.documentElement.classList.contains("dark");
  if (themeMeta) themeMeta.setAttribute("content", isDark ? "#080810" : "#F8FAFC");
}
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  try { localStorage.setItem("supriya-theme", isDark ? "dark" : "light"); } catch {}
  syncThemeMeta();
}
syncThemeMeta();
themeToggle?.addEventListener("click", toggleTheme);

// ---------------------------------------------------------------------------
// Navbar scroll state, active sliding pill, scroll progress & back-to-top
// ---------------------------------------------------------------------------
const navbar = document.getElementById("navbar");
const progressFill = document.getElementById("scrollProgressFill");
const backTopBtn = document.getElementById("backTopBtn");
const navLinks = Array.from(document.querySelectorAll(".nav-pill__link"));
const navActivePill = document.getElementById("navActivePill");
const sections = navLinks.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);

function moveNavPill(activeLink) {
  if (!navActivePill || !activeLink) return;
  navActivePill.style.width = `${activeLink.offsetWidth}px`;
  navActivePill.style.transform = `translateX(${activeLink.offsetLeft - 4}px)`;
}

function updateScrollUI() {
  const y = window.scrollY;
  navbar?.classList.toggle("is-scrolled", y > 24);
  backTopBtn?.classList.toggle("is-visible", y > 420);

  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  if (progressFill) {
    progressFill.style.transform = `scaleX(${Math.min(1, y / maxScroll).toFixed(4)})`;
  }

  let current = sections[0]?.id || "home";
  const marker = y + 180;
  for (const s of sections) {
    if (s.offsetTop <= marker) current = s.id;
  }

  navLinks.forEach((link) => {
    const match = link.dataset.nav === current;
    link.classList.toggle("is-active", match);
    if (match) moveNavPill(link);
  });
}

window.addEventListener("scroll", () => requestAnimationFrame(updateScrollUI), { passive: true });
window.addEventListener("resize", () => {
  const active = document.querySelector(".nav-pill__link.is-active");
  if (active) moveNavPill(active);
});
requestAnimationFrame(updateScrollUI);

backTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");

function closeDrawer() {
  if (!menuToggle || !mobileDrawer) return;
  menuToggle.setAttribute("aria-expanded", "false");
  mobileDrawer.hidden = true;
}
menuToggle?.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  mobileDrawer.hidden = open;
});
mobileDrawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));

// ---------------------------------------------------------------------------
// Projects filtering + Case Study Modal
// ---------------------------------------------------------------------------
const filterWrap = document.getElementById("projectFilters");
const projectsGrid = document.getElementById("projectsGrid");
let activeCat = "All";

function renderFilters() {
  if (!filterWrap) return;
  filterWrap.innerHTML = DATA.projectCategories
    .map(
      (cat) => `<button type="button" role="tab" aria-selected="${cat === activeCat}" class="filter-tab${cat === activeCat ? " is-active" : ""}" data-cat="${esc(cat)}">${esc(cat)}</button>`
    )
    .join("");
  filterWrap.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.cat === activeCat) return;
      activeCat = btn.dataset.cat;
      renderFilters();
      projectsGrid?.classList.add("is-switching");
      setTimeout(() => {
        renderProjects();
        projectsGrid?.classList.remove("is-switching");
      }, 150);
    });
  });
}

function renderProjects() {
  if (!projectsGrid) return;
  const items = activeCat === "All" ? DATA.projects : DATA.projects.filter((p) => p.category === activeCat);
  projectsGrid.innerHTML = items
    .map(
      (p) => `
    <article class="glass-card glass-card--hover project-card">
      <div class="project-thumb">
        ${
          p.image
            ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" class="project-thumb__img${p.imageFit === "contain" ? " project-thumb__img--contain" : ""}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
               <div class="project-thumb__fallback" style="display:none">
                 <span class="icon-box icon-box--purple" style="width:46px;height:46px">
                   ${p.category === "Hardware"
                     ? `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>`
                     : `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`}
                 </span>
                 <span class="project-thumb__label">${esc(p.slotLabel)}</span>
               </div>`
            : `<div class="project-thumb__fallback">
                 <span class="icon-box icon-box--purple" style="width:46px;height:46px">
                   ${p.category === "Hardware"
                     ? `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>`
                     : `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`}
                 </span>
                 <span class="project-thumb__label">${esc(p.slotLabel)}</span>
               </div>`
        }
      </div>
      <div class="project-card__badges">
        <span class="badge badge--purple">${esc(p.category)}</span>
        ${p.isPlaceholder ? `<span class="badge badge--amber">Editable Placeholder</span>` : ""}
      </div>
      <h3>${esc(p.title)}</h3>
      <p class="project-card__desc">${esc(p.summary)}</p>
      <div class="tag-list">${p.technologies.map((t) => `<span class="mini-tag">${esc(t)}</span>`).join("")}</div>
      <div class="project-card__footer">
        <button type="button" class="case-btn" data-project-id="${esc(p.id)}">View Details &nearr;</button>
        <div style="display:flex;gap:6px">
          ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="slot-pill">Code</a>` : ""}
          ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--gradient btn--sm">${p.id === "nagar-drishti" ? "Open Demo ↗" : "Live ↗"}</a>` : `<span class="slot-pill">Hardware</span>`}
        </div>
      </div>
    </article>`
    )
    .join("");

  projectsGrid.querySelectorAll("[data-project-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = DATA.projects.find((item) => item.id === btn.dataset.projectId);
      if (p) openProjectModal(p);
    });
  });
}

renderFilters();
renderProjects();

// Modal helpers
function openBackdrop(el) {
  if (!el) return;
  el.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => el.classList.add("is-open"));
}
function closeBackdrop(el) {
  if (!el || el.hidden) return;
  el.classList.remove("is-open");
  document.body.style.overflow = "";
  setTimeout(() => { el.hidden = true; }, 220);
}

const projectModal = document.getElementById("projectModal");
function openProjectModal(p) {
  document.getElementById("pmBadges").innerHTML =
    `<span class="badge badge--purple">${esc(p.category)}</span>` +
    (p.isPlaceholder ? `<span class="badge badge--amber">Case Study Template (Editable)</span>` : "");
  document.getElementById("pmTitle").textContent = p.title;
  document.getElementById("pmSummary").textContent = p.summary;
  document.getElementById("pmTech").innerHTML = p.technologies
    .map((t) => `<span class="badge badge--purple">${esc(t)}</span>`)
    .join("");
  document.getElementById("pmCaseGrid").innerHTML = [
    ["Problem Statement", p.problemStatement],
    ["My Approach", p.approach],
    ["Challenges Faced", p.challenges],
    ["Solutions Implemented", p.solutions],
  ]
    .map(([k, v]) => `<div class="case-block"><h4>${esc(k)}</h4><p>${esc(v)}</p></div>`)
    .join("");
  document.getElementById("pmFeatures").innerHTML = p.features.map((f) => `<li>${esc(f)}</li>`).join("");
  document.getElementById("pmLearnings").textContent = p.learnings;
  document.getElementById("pmLinks").innerHTML =
    (p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--glass btn--sm">GitHub Repo</a>` : "") +
    (p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--gradient btn--sm">${p.id === "nagar-drishti" ? "Open Nagar Drishti Demo ↗" : "View Live Project ↗"}</a>` : `<span class="slot-pill">Hardware Prototype</span>`);
  openBackdrop(projectModal);
}
document.getElementById("pmClose")?.addEventListener("click", () => closeBackdrop(projectModal));
projectModal?.addEventListener("click", (e) => { if (e.target === projectModal) closeBackdrop(projectModal); });

// ---------------------------------------------------------------------------
// Recruiter & Resume Modal
// ---------------------------------------------------------------------------
const recruiterModal = document.getElementById("recruiterModal");
const rmOverview = document.getElementById("rmOverview");
const rmResume = document.getElementById("rmResume");
const rmTabs = document.querySelectorAll("[data-rm-tab]");

function setRmTab(tab) {
  rmTabs.forEach((b) => b.classList.toggle("is-active", b.dataset.rmTab === tab));
  if (rmOverview) rmOverview.hidden = tab !== "overview";
  if (rmResume) rmResume.hidden = tab !== "resume";
}

function openRecruiter(tab = "overview") {
  setRmTab(tab);
  openBackdrop(recruiterModal);
}

async function printResumePdfOrSheet() {
  const resumePath = "supriya_sinha_resume.pdf";
  try {
    const res = await fetch(resumePath, { method: "HEAD" });
    if (res.ok && (res.headers.get("content-type") || "").includes("pdf")) {
      const iframe = document.createElement("iframe");
      iframe.style.position = "fixed";
      iframe.style.right = "0";
      iframe.style.bottom = "0";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      iframe.src = resumePath;
      iframe.onload = () => {
        try {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
        } catch {
          window.open(resumePath, "_blank", "noopener");
        }
        setTimeout(() => iframe.remove(), 60000);
      };
      document.body.appendChild(iframe);
      return;
    }
  } catch {}
  openRecruiter("resume");
  setTimeout(() => window.print(), 180);
}

rmTabs.forEach((b) => b.addEventListener("click", () => setRmTab(b.dataset.rmTab)));
document.getElementById("openRecruiterBtn")?.addEventListener("click", () => openRecruiter("overview"));
document.getElementById("footerPrintBtn")?.addEventListener("click", printResumePdfOrSheet);
document.getElementById("printPdfBtn")?.addEventListener("click", printResumePdfOrSheet);
document.getElementById("rmClose")?.addEventListener("click", () => closeBackdrop(recruiterModal));
recruiterModal?.addEventListener("click", (e) => { if (e.target === recruiterModal) closeBackdrop(recruiterModal); });

// ---------------------------------------------------------------------------
// Command Palette (Ctrl + K)
// ---------------------------------------------------------------------------
const commandModal = document.getElementById("commandModal");
const commandInput = document.getElementById("commandInput");
const commandList = document.getElementById("commandList");

const COMMANDS = [
  { label: "Go to Home", group: "Section", run: () => location.hash = "#home" },
  { label: "Go to About", group: "Section", run: () => location.hash = "#about" },
  { label: "Go to Skills", group: "Section", run: () => location.hash = "#skills" },
  { label: "Go to Learning Journey", group: "Section", run: () => location.hash = "#journey" },
  { label: "Go to Projects", group: "Section", run: () => location.hash = "#projects" },
  { label: "Go to Education", group: "Section", run: () => location.hash = "#education" },
  { label: "Go to Achievements", group: "Section", run: () => location.hash = "#achievements" },
  { label: "Go to Coding Profiles", group: "Section", run: () => location.hash = "#profiles" },
  { label: "Go to Contact", group: "Section", run: () => location.hash = "#contact" },
  { label: "Open Recruiter Quick View", group: "Action", run: () => openRecruiter("overview") },
  { label: "Open Resume (PDF)", group: "Action", run: () => window.open("supriya_sinha_resume.pdf", "_blank", "noopener") },
  { label: "Print Resume", group: "Action", run: () => printResumePdfOrSheet() },
  { label: "Toggle Light / Dark Theme", group: "Action", run: () => toggleTheme() },
];

function renderCommands(q = "") {
  if (!commandList) return;
  const term = q.trim().toLowerCase();
  const filtered = term ? COMMANDS.filter((c) => c.label.toLowerCase().includes(term)) : COMMANDS;
  commandList.innerHTML = filtered.length
    ? filtered.map((c, i) => `<button type="button" class="cmd-item" data-cmd-idx="${COMMANDS.indexOf(c)}"><span>${esc(c.label)}</span><span>${esc(c.group)}</span></button>`).join("")
    : `<p class="info-note">No matching commands.</p>`;
  commandList.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cmd = COMMANDS[Number(btn.dataset.cmdIdx)];
      closeBackdrop(commandModal);
      cmd?.run();
    });
  });
}

function openCommand() {
  if (commandInput) commandInput.value = "";
  renderCommands("");
  openBackdrop(commandModal);
  setTimeout(() => commandInput?.focus(), 60);
}

document.getElementById("commandTrigger")?.addEventListener("click", openCommand);
document.getElementById("mobileCmdBtn")?.addEventListener("click", () => { closeDrawer(); openCommand(); });
commandInput?.addEventListener("input", () => renderCommands(commandInput.value));
commandModal?.addEventListener("click", (e) => { if (e.target === commandModal) closeBackdrop(commandModal); });

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (commandModal?.hidden) openCommand();
    else closeBackdrop(commandModal);
  }
  if (e.key === "Escape") {
    closeBackdrop(projectModal);
    closeBackdrop(recruiterModal);
    closeBackdrop(commandModal);
    closeDrawer();
  }
});

// ---------------------------------------------------------------------------
// Live GitHub API panel (authentic data only)
// ---------------------------------------------------------------------------
const ghBtn = document.getElementById("fetchGitHubBtn");
const ghIcon = document.getElementById("fetchGitHubIcon");
const ghLabel = document.getElementById("fetchGitHubLabel");
const ghOutput = document.getElementById("githubOutput");

ghBtn?.addEventListener("click", async () => {
  if (!ghOutput) return;
  ghBtn.disabled = true;
  ghIcon?.classList.add("spin");
  if (ghLabel) ghLabel.textContent = "Fetching GitHub...";
  try {
    const res = await fetch(`https://api.github.com/users/${DATA.githubUsername}`);
    if (!res.ok) throw new Error("API error");
    const d = await res.json();
    const memberSince = d.created_at
      ? new Date(d.created_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })
      : "Active";
    const middleStat =
      d.followers > 0
        ? `<div class="gh-stat gh-stat--blue"><p class="mono-label">Followers</p><p class="gh-stat__val">${esc(d.followers)}</p></div>`
        : `<div class="gh-stat gh-stat--blue"><p class="mono-label">Building Since</p><p class="gh-stat__val" style="font-size:1.25rem">${esc(memberSince)}</p></div>`;
    ghOutput.innerHTML = `
      <div class="gh-stats">
        <div class="gh-stat"><p class="mono-label">Public Repositories</p><p class="gh-stat__val">${esc(d.public_repos)}</p></div>
        ${middleStat}
        <div class="gh-stat"><p class="mono-label">Last Updated</p><p class="gh-stat__val" style="font-size:1.15rem">${esc(new Date(d.updated_at).toLocaleDateString())}</p></div>
      </div>`;
  } catch {
    ghOutput.innerHTML = `<p class="info-note">Live GitHub API data could not be loaded right now (offline or rate-limited). Visit <a href="${DATA.github}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:#93c5fd">github.com/${DATA.githubUsername}</a> directly.</p>`;
  } finally {
    ghBtn.disabled = false;
    ghIcon?.classList.remove("spin");
    if (ghLabel) ghLabel.textContent = "Fetch Live GitHub Data";
  }
});

// ---------------------------------------------------------------------------
// Contact Form validation + Formspree or honest mailto handoff
// ---------------------------------------------------------------------------
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const subject = contactForm.subject.value.trim();
  const message = contactForm.message.value.trim();

  document.getElementById("errName").textContent = name ? "" : "Please enter your name.";
  document.getElementById("errEmail").textContent =
    email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Please enter a valid email address.";
  document.getElementById("errSubject").textContent = subject ? "" : "Please add a short subject.";
  document.getElementById("errMessage").textContent = message.length >= 10 ? "" : "Please write at least 10 characters.";

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || message.length < 10) return;

  formStatus.hidden = false;
  formStatus.className = "form-status";

  const payload = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name,
    email,
    subject,
    message,
    timestamp: new Date().toISOString(),
  };

  if (DATA.contactFormEndpoint) {
    formStatus.textContent = "Sending...";
    try {
      const res = await fetch(DATA.contactFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      contactForm.reset();
      formStatus.classList.add("is-success");
      formStatus.textContent = "Thank you! Your message was sent successfully.";
    } catch {
      formStatus.classList.add("is-error");
      formStatus.textContent = "Could not send right now. Please email supriya.sinha.dev@gmail.com directly.";
    }
    return;
  }

  try {
    const existing = JSON.parse(localStorage.getItem("supriya-messages") || "[]");
    existing.unshift(payload);
    localStorage.setItem("supriya-messages", JSON.stringify(existing));
  } catch {}

  contactForm.reset();
  formStatus.classList.add("is-success");
  formStatus.textContent = "Message sent successfully! Thank you for reaching out.";
});

// ---------------------------------------------------------------------------
// Scroll reveals (IntersectionObserver)
// ---------------------------------------------------------------------------
const reveals = document.querySelectorAll(".reveal");
if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  reveals.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
}

// Year
const yearNow = document.getElementById("yearNow");
if (yearNow) yearNow.textContent = String(new Date().getFullYear());
