// Single source of truth for portfolio content.
// Used by the 3D monitor UI, the floating CV letter and the 2D fallback page.
//
// How to add or edit a project:
//   - title:       Project name
//   - type:        Short category label shown above the title
//   - description: Short 1-line summary shown in the grid plaque
//   - details:     Full paragraph shown in the slide-out right sidebar
//   - highlights:  Bullet points of key features / achievements in the sidebar
//   - tech:        Array of tech stack tags shown in the sidebar
//   - image:       Screenshot path under /public/projects/
//   - liveUrl:     Optional live demo link (leave "" if none)
//   - githubUrl:   Optional source code link (leave "" if none)
//   - href:        Primary fallback link

export const profile = {
  name: "Nimsara Piumal",
  shortName: "N. Piumal",
  title: "Computer Engineering Graduate",
  tagline: "I build full-stack apps, 3D experiences on the web and high-performance software.",
  // Drop your CV into /public/cv.pdf (or change this path).
  cvUrl: "/cv.pdf",
};

export const skills = ["java", "typeScript", "react", "springboot", "three.js", "cuda"];

export const socials = [
  { label: "GitHub", href: "https://github.com/p1uma1", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nimsara-piumal-uor", icon: "linkedin" },
];

export const projects = [
  {
    id: "the-insight",
    title: "The Insight",
    type: "FULL STACK · MATHS",
    description: "E-Learning Platform",
    details:
      "An e-learning platform with interactive lessons for Physics, Mathematics, and Computer Science",
    highlights: [
      "Interactive lessons featuring 2D/3D visualizations, simulations, and quizzes",
    "Astro SSG with Svelte islands for fast, interactive learning experiences",
    "Custom course management dashboard for creating and organizing lessons",
    ],
    tech: ["Astro","svelte", "TypeScript", "Spring Boot", "PostgreSQL"],
    image: "/projects/delivo.png",
    liveUrl: "https://nerdlk.netlify.app/",
    // githubUrl: "https://github.com/p1uma1/delivo",
    href: "https://nerdlk.netlify.app/",
  },
  {
    id: "ai-landscape-designer",
    title: "AI Landscape Designer",
    type: "3D Web · AI",
    description: "AI-assisted outdoor design",
    details:
      "An interactive 3D landscape planning tool that combines generative AI recommendations with real-time WebGL terrain and foliage visualization.",
    highlights: [
      "Interactive 3D scene manipulation for outdoor layouts",
      "AI-driven plant and layout suggestions based on user preferences",
    ],
    tech: ["Three.js", "React", "Python", "FastAPI"],
    image: "/projects/AI_land.png",
    liveUrl: "",
    githubUrl: "https://github.com/oshadakavinda/ai-landscape-designer-3d",
    href: "https://github.com/oshadakavinda/ai-landscape-designer-3d",
  },
  {
    id: "n-body-simulation",
    title: "N-Body Simulation",
    type: "HPC / CUDA · ASTRONOMY",
    description: "Parallel particle simulation",
    details:
      "A high-performance gravitational N-Body simulator accelerated on the GPU with CUDA, computing pairwise particle interactions across thousands of bodies in real time.",
    highlights: [
      "Tiled shared-memory CUDA kernels for O(N²) force calculation",
      "Benchmarked significant speedup over single- and multi-threaded CPU baselines",
      "Configurable particle counts, time-steps, and softening factors",
    ],
    tech: ["CUDA", "C / C++", "Nodejs", "Parallel Computing"],
    image: "/projects/n_body.png",
    liveUrl: "",
    githubUrl: "https://github.com/p1uma1/N_Body_Simulation",
    href: "https://github.com/p1uma1/N_Body_Simulation",
  },
  {
    id: "sinhala-ocr",
    title: "Sinhala OCR",
    type: "AI / OCR · IMAGE PROCESSING",
    description: "Text recognition system",
    details:
      "An optical character recognition pipeline tailored for printed and scanned Sinhala script, handling complex vowel modifiers and ligatures with deep learning.",
    highlights: [
      "Custom preprocessing for skew correction, denoising, and line/character segmentation",
      "Trained deep classifier for Sinhala base characters and modifier combinations",
      "Outputs editable Unicode Sinhala text from document scans",
    ],
    tech: ["Python", "PyTorch", "OpenCV", "Deep Learning"],
    image: "/projects/sinOCR.png",
    liveUrl: "",
    githubUrl: "https://github.com/p1uma1/SinhalaOCR",
    href: "https://github.com/p1uma1/SinhalaOCR",
  },
];

// Font Awesome Free v7 icons (https://fontawesome.com/license/free)
export const icons = {
  github:
    "M280.5 426.5C214.5 418.5 168 371 168 309.5C168 284.5 177 257.5 192 239.5C185.5 223 186.5 188 194 173.5C214 171 241 181.5 257 196C276 190 296 187 320.5 187C345 187 365 190 383 195.5C398.5 181.5 426 171 446 173.5C453 187 454 222 447.5 239C463.5 258 472 283.5 472 309.5C472 371 425.5 417.5 358.5 426C375.5 437 387 461 387 488.5L387 540.5C387 555.5 399.5 564 414.5 558C505 523.5 576 433 576 321C576 179.5 461 64 319.5 64C178 64 64 179.5 64 321C64 432 134.5 524 229.5 558.5C243 563.5 256 554.5 256 541L256 501C249 504 240 506 232 506C199 506 179.5 488 165.5 454.5C160 441 154 433 142.5 431.5C136.5 431 134.5 428.5 134.5 425.5C134.5 419.5 144.5 415 154.5 415C169 415 181.5 424 194.5 442.5C204.5 457 215 463.5 227.5 463.5C240 463.5 248 459 259.5 447.5C268 439 274.5 431.5 280.5 426.5z",
  linkedin:
    "M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z",
};

export function iconSvg(name) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true"><path fill="currentColor" d="${icons[name]}"/></svg>`;
}
