const BASE = import.meta.env?.BASE_URL ?? "/Nimsara-Piumal/";
const asset = (path) => `${BASE}${path}`;

export const profile = {
  name: "Nimsara Piumal",
  role: "Software Engineer · Computer Engineering",
  intro:
    "Software engineer from Sri Lanka. Finished BSc (Hons) Computer Engineering coursework at the University of Ruhuna.",
  email: "nimsarapiumalsac@gmail.com",
  phone: "+94 70 3522 847",
  phoneHref: "tel:+94703522847",
  cvUrl: asset("cv.pdf"),
  socials: [
    { label: "GitHub", href: "https://github.com/p1uma1" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nimsara-piumal-uor" },
  ],
  heroPhoto: {
    src: asset("new/profile.webp"),
    alt: "Nimsara Piumal",
    caption: "Nimsara Piumal",
    position: "50% 25%",
  },
  philosophy: {
    heading: "How I Build",
    paragraphs: [
      "I build full-stack web apps, mobile apps, and 3d web experiences. On personal projects I keep AI minimal to learn deeply; on commercial work I use it to ship faster.",
    ],
  },
  internPhoto: {
    src: asset("new/intern.jpeg"),
    alt: "With the engineering team at Central Finance Company PLC, Colombo 02",
    caption: "Central Finance Company PLC, Colombo 02",
    position: "55% 42%",
  },
  campusPhoto: {
    src: asset("new/uni.jpeg"),
    alt: "Faculty of Engineering, University of Ruhuna",
    caption: "Faculty of Engineering, University of Ruhuna",
    position: "50% 34%",
  },
};

export const featuredLibrary = {
  id: "sand2text",
  name: "Sand2Text",
  packageName: "sand2text",
  version: "1.0.1",
  downloads: "500+",
  year: "2026",
  installCmd: "npm install sand2text",
  description:
    "Lightweight, zero-dependency JavaScript library for interactive particle text morphing on HTML5 Canvas. Type any text, scatter grains with your cursor, or switch animation effects in real time.",
  npmUrl: "https://www.npmjs.com/package/sand2text",
  githubUrl: "https://github.com/p1uma1/SandToText",
  presets: ["Sand2Text", "500+ Downloads", "Canvas", "Nimsara"],
  effects: [
    { id: "default", label: "Default" },
    { id: "wave", label: "Wave" },
    { id: "pulse", label: "Pulse" },
    { id: "blink", label: "Blink" },
    { id: "flicker", label: "Flicker" },
  ],
};

export const projects = [
  {
    id: "the-insight",
    title: "The Insight",
    year: "2026",
    summary: "Interactive Physics, Maths, and CS e-learning site with 2D/3D simulations.",
    details:
      "A live e-learning site built around visual explanations and interactive simulations. Public frontend runs on Astro and Svelte, backed by a Spring Boot REST API and a separate SvelteKit admin portal.",
    highlights: [
      "Interactive 2D/3D physics simulations, visual explanations, and quizzes.",
      "Spring Boot + PostgreSQL REST API for courses, modules, and lessons.",
      "Separate SvelteKit admin app with auth and media uploads.",
      "Deployed across Netlify (web), Render (API), and Cloudflare (admin).",
    ],
    tech: ["Astro", "Svelte", "TypeScript", "Three.js", "Spring Boot", "PostgreSQL"],
    image: asset("projects/the-insight.png"),
    link: { label: "Live", href: "https://nerdlk.netlify.app/" },
  },
  {
    id: "ai-landscape-designer",
    title: "AI Landscape Designer 3D",
    year: "2026",
    summary: "3D outdoor layout planner using Gemini API and React Three Fiber.",
    details:
      "Describe outdoor requirements in plain text and inspect the generated 2D plan, 3D layout, and walkthrough directly in the browser.",
    highlights: [
      "Uses the Gemini API to generate outdoor layouts and plant choices.",
      "Interactive 3D scene manipulation and walkthroughs in React Three Fiber.",
      "Python FastAPI backend handling prompt generation and layout updates.",
    ],
    tech: ["React", "Three.js", "Python", "FastAPI", "Gemini API"],
    image: asset("projects/AI_land.png"),
    link: { label: "GitHub", href: "https://github.com/oshadakavinda/ai-landscape-designer-3d" },
  },
  {
    id: "sinhala-ocr",
    title: "Sinhala OCR Studio",
    year: "2026",
    summary: "Sinhala text recognition using Vision Transformer and TrOCR.",
    details:
      "OCR pipeline for printed and handwritten Sinhala script supporting line, document, and character modes, outputting editable Unicode text.",
    highlights: [
      "Vision Transformer encoder with a TrOCR decoder trained for Sinhala script.",
      "OpenCV preprocessing for skew correction, denoising, and segmentation.",
      "FastAPI inference backend paired with a React studio UI.",
    ],
    tech: ["Python", "PyTorch", "TrOCR", "OpenCV", "FastAPI", "React"],
    image: asset("projects/sinOCR.png"),
    link: { label: "GitHub", href: "https://github.com/p1uma1/SinhalaOCR" },
  },
  {
    id: "n-body-simulation",
    title: "N-Body Simulation",
    year: "2024",
    summary: "3D gravitational N-body simulator across C++, OpenMP, MPI, and CUDA.",
    details:
      "Pairwise gravitational particle simulator comparing serial, multithreaded, distributed, and GPU implementations with live WebSocket streaming to Three.js.",
    highlights: [
      "Tiled shared-memory CUDA kernels for parallel O(N²) force calculation.",
      "Benchmarked serial C++, POSIX Threads, OpenMP, MPI, and CUDA backends.",
      "Node.js WebSocket server streaming live particle positions to Three.js.",
    ],
    tech: ["C++", "CUDA", "OpenMP", "MPI", "Node.js", "Three.js"],
    image: asset("projects/n_body.png"),
    link: { label: "GitHub", href: "https://github.com/p1uma1/N_Body_Simulation" },
  },
  {
    id: "delivery-management-platform",
    title: "Delivery Management Platform",
    year: "2026",
    summary: "Node.js microservices with Google OAuth 2.0, RabbitMQ, and AKS CI/CD.",
    details:
      "Multi-service delivery platform built with Express, PostgreSQL, and RabbitMQ, containerized with Docker and deployed to Azure Kubernetes Service via GitHub Actions.",
    highlights: [
      "Decoupled services communicating over RabbitMQ with PostgreSQL storage.",
      "Google OAuth 2.0 authentication with session and refresh-token handling.",
      "Automated Docker deployments to Azure Kubernetes Service (3 replicas).",
    ],
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "RabbitMQ", "Docker", "AKS"],
    image: null,
    link: null,
  },
  {
    id: "sand2text",
    title: "Sand2Text",
    year: "2026",
    featured: true,
    summary: "Zero-dependency JS library for particle text morphing on HTML5 Canvas (500+ npm downloads).",
    details:
      "Published npm package with 500+ downloads built on the HTML5 Canvas API. Provides a minimal configuration API for live particle text morphing, cursor-repulsion physics, and built-in visual effects across ES modules and standalone browser scripts.",
    highlights: [
      "500+ downloads on npm with zero runtime dependencies (~10 KB unpacked).",
      "Simple API for live text morphing (setText), particle scattering (spread), and custom density.",
      "Built-in animation effects (default, wave, pulse, blink, flicker) with mouse-repulsion physics.",
      "Bundled with Vite for ES module and UMD browser-script usage.",
    ],
    tech: ["JavaScript", "HTML5 Canvas", "Vite", "npm"],
    image: null,
    link: { label: "npm", href: "https://www.npmjs.com/package/sand2text" },
    secondaryLink: { label: "GitHub", href: "https://github.com/p1uma1/SandToText" },
  },
];

export const games = [
  {
    id: "christmas-runner",
    title: "Christmas Runner",
    badge: "",
    summary:
      "My first browser game, a festive 2D endless runner built from scratch with HTML, CSS, and vanilla JavaScript. Leap over snowy rocks and crates right in the browser.",
    tech: ["HTML", "CSS", "Vanilla JS"],
    image: asset("games/christmas-runner.webp"),
    link: { label: "Play on itch.io", href: "https://p1uma1.itch.io/christmas-runner" },
  },
];

export const experience = [
  {
    role: "Trainee Software Engineer",
    org: "Central Finance Company PLC",
    period: "Jun - Dec 2025",
    location: "Colombo 02",
    points: [
      "Maintained the Java, Spring Boot, Angular, and Oracle vehicle-hiring system.",
      "Refactored legacy fee-calculation logic for updated business rules.",
      "Built an internal project management platform.",
    ],
  },
];

export const education = [
  {
    degree: "BSc (Hons) Computer Engineering",
    school: "University of Ruhuna",
    schoolUrl: "https://www.eng.ruh.ac.lk/",
    period: "2022 - 2026",
    detail: "Coursework completed · GPA 3.60 / 4.00 (final sem pending)",
  },
  {
    degree: "GCE A/L (Physical Science)",
    school: "St. Anne's College, Kurunegala",
    schoolUrl: null,
    period: "2012 - 2020",
    detail: "Maths A · Physics A · Chemistry B · Z-score 1.88",
  },
];

export const stack = [
  { label: "Languages", items: "C++, Java, TypeScript, JavaScript, Python, Dart" },
  { label: "Frontend", items: "React, Angular, Astro, SvelteKit, Three.js" },
  { label: "Backend", items: "Spring Boot, Node.js, Express, FastAPI" },
  { label: "Data & Cloud", items: "PostgreSQL, Oracle, MongoDB, Docker, Azure, AKS" },
  { label: "Messaging & HPC", items: "Kafka, RabbitMQ, CUDA, Pthreads, OpenMP, MPI" },
];
