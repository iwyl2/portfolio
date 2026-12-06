export type ProjectCategory = "all" | "ai-backend" | "systems-tools" | "embedded-cpp";

export interface FlagshipMetric {
  label: string;
  value: string;
}

export interface FlagshipProject {
  id: string;
  title: string;
  subtitle: string;
  yearOrContext: string;
  repoUrl: string;
  repoLabel: string;
  categories: Exclude<ProjectCategory, "all">[];
  summary: string;
  metrics: FlagshipMetric[];
  architectureNotes: string[];
}

export interface SelectedProject {
  id: string;
  title: string;
  tagline: string;
  stack: string[];
  repoUrl: string;
  repoLabel: string;
  categories: Exclude<ProjectCategory, "all">[];
  bullets: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
}

export interface StackGroup {
  domain: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  qualification: string;
  institution: string;
}

export const PROFILE = {
  name: "Poorna Rajapaksha",
  role: "Software Engineer — AI & Backend",
  location: "Colombo, Sri Lanka",
  status: "Instructor @ NIBM · BSc Applied AI (Coventry)",
  email: "poornarajapaksha339@gmail.com",
  githubUrl: "https://github.com/iwyl2",
  githubHandle: "iwyl2",
  phoneDisplay: "+94 71 553 6337",
  whatsappUrl: "https://wa.me/94715536337",
  headline: "Building grounded AI systems, backend APIs, and low-level tools.",
  overview:
    "Computing undergraduate specializing in Applied AI at Coventry University and Instructor at NIBM. I build retrieval-augmented generation platforms, RESTful services, algorithmic dispatch backends, and hardware-coupled software—focused on measurable reliability, low memory footprints, and clean architecture.",
} as const;

export const NAV_SECTIONS = [
  { id: "overview", index: "01", label: "Overview" },
  { id: "projects", index: "02", label: "Projects" },
  { id: "experience", index: "03", label: "Experience" },
  { id: "stack", index: "04", label: "Stack" },
  { id: "credentials", index: "05", label: "Credentials" },
] as const;

export const PROJECT_FILTERS: { id: ProjectCategory; label: string; count: number }[] = [
  { id: "all", label: "All", count: 7 },
  { id: "ai-backend", label: "AI & Backend", count: 3 },
  { id: "systems-tools", label: "Systems & Tools", count: 3 },
  { id: "embedded-cpp", label: "Embedded & C++", count: 2 },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "document-intelligence",
    title: "Document Intelligence",
    subtitle: "Multi-Tenant RAG Platform",
    yearOrContext: "Flagship · Applied AI",
    repoUrl: "https://github.com/iwyl2/document-intelligence",
    repoLabel: "iwyl2/document-intelligence",
    categories: ["ai-backend"],
    summary:
      "Retrieval-augmented generation platform answering questions over PDFs with source-file and page citations and deterministic fallbacks to prevent hallucination.",
    metrics: [
      { label: "RETRIEVAL", value: "Recall@5 = 1.00 · MRR = 0.83" },
      { label: "FOOTPRINT", value: "< 60 MB RAM (Embeddings)" },
      { label: "QUALITY", value: "67 Automated Tests" },
      { label: "STACK", value: "Python · FastAPI · ChromaDB · PyTorch · Next.js · Docker" },
    ],
    architectureNotes: [
      "Implemented semantic chunking placing boundaries where cosine similarity between adjacent sentences drops past the 80th percentile, replacing fixed character-count splitting.",
      "Designed a pluggable embedding layer supporting local PyTorch embeddings and a cloud embedding API with a footprint under 60 MB RAM for serverless container deployment.",
      "Developed multi-tenant workspaces with per-session vector collections, JWT authentication, bcrypt password hashing, admin user approval, and full deletion across both vector store and relational database.",
      "Evaluated retrieval using Recall@k and MRR on synthetic fixtures (Recall@5 = 1.00, MRR = 0.83) and built a 67-test automated suite.",
    ],
  },
  {
    id: "suwaroute",
    title: "SuwaRoute",
    subtitle: "Smart Ambulance Dispatch System",
    yearOrContext: "Flagship · Algorithms & API",
    repoUrl: "https://github.com/iwyl2/SuwaRoute",
    repoLabel: "iwyl2/SuwaRoute",
    categories: ["ai-backend"],
    summary:
      "Emergency routing and dispatch platform combining weighted road-graph shortest-path computation and priority-queue triage behind a REST API and React dashboard.",
    metrics: [
      { label: "ALGORITHMS", value: "Dijkstra Shortest Path · Heap Priority Queue" },
      { label: "ARCHITECTURE", value: "FastAPI + Spring Boot + React" },
      { label: "COLLABORATION", value: "4-Person Team (PDSA)" },
      { label: "STACK", value: "React · FastAPI · Spring Boot · REST" },
    ],
    architectureNotes: [
      "Integrated dispatch algorithms (Dijkstra's shortest path over a weighted road graph and a heap-based priority queue for emergency prioritization) into a FastAPI backend, exposing routing and dispatch via REST endpoints.",
      "Designed and built the React front end—including the dashboard and ambulance, route, and emergency management views—and connected it to the API.",
      "Collaborated with three teammates using Git and GitHub for the Programming, Data Structures and Algorithms (PDSA) course project.",
    ],
  },
];

export const SELECTED_PROJECTS: SelectedProject[] = [
  {
    id: "embedded-sorting",
    title: "Embedded Sorting System",
    tagline: "ESP32 automated colour-sorting mechanism with custom 3D frame",
    stack: ["ESP32", "Embedded C", "L298N", "PWM", "3D Design"],
    repoUrl: "https://github.com/iwyl2/embedded-luggage-handling-system",
    repoLabel: "iwyl2/embedded-luggage-handling-system",
    categories: ["embedded-cpp"],
    bullets: [
      "Built an ESP32-based automated sorting system that detects an object, identifies its category by colour, positions a servo to drop it into the target bin, and returns to home position.",
      "Wrote firmware for sensor input, PWM motor control via an L298N driver, and state-based control flow.",
      "Designed the circuit wiring and 3D-modelled the mechanical frame for stable bin alignment and accurate dropping.",
    ],
  },
  {
    id: "http-caller",
    title: "Http-Caller",
    tagline: "Lightweight terminal HTTP client (Postman alternative)",
    stack: ["Python", "Typer", "Rich"],
    repoUrl: "https://github.com/iwyl2/Http-Caller",
    repoLabel: "iwyl2/Http-Caller",
    categories: ["systems-tools"],
    bullets: [
      "Built a command-line HTTP client supporting GET, POST, PUT, PATCH, and DELETE requests with optional JSON bodies and custom headers.",
      "Displayed requests and responses in formatted Rich panels with syntax-highlighted JSON and line numbers, handling invalid JSON responses without crashing.",
    ],
  },
  {
    id: "bbc-news-aggregator",
    title: "BBC News Aggregator",
    tagline: "Full-stack live headline scraper and card-based reader",
    stack: ["Python", "FastAPI", "Selenium", "React"],
    repoUrl: "https://github.com/iwyl2/News-Aggregator",
    repoLabel: "iwyl2/News-Aggregator",
    categories: ["ai-backend"],
    bullets: [
      "Built a full-stack news aggregator whose FastAPI backend scrapes live BBC News headlines and summaries with Selenium and serves them to a React front end.",
      "Designed a responsive card-based interface with dynamic refresh to load the latest articles.",
    ],
  },
  {
    id: "noter",
    title: "Noter",
    tagline: "Windows desktop Markdown editor with live dark HTML preview",
    stack: ["C#", "WinForms", "WebView2"],
    repoUrl: "https://github.com/iwyl2/Noter",
    repoLabel: "iwyl2/Noter",
    categories: ["systems-tools"],
    bullets: [
      "Built a Windows desktop Markdown editor featuring a folder and file browser sidebar, create/edit/save functionality, and a live dark-themed HTML preview powered by WebView2.",
    ],
  },
  {
    id: "paddle-quest",
    title: "Paddle Quest",
    tagline: "2D multi-scene arcade game in C++17 and raylib",
    stack: ["C++17", "raylib", "CMake"],
    repoUrl: "https://github.com/Poorna-Raj/Paddle-quest",
    repoLabel: "Poorna-Raj/Paddle-quest",
    categories: ["systems-tools", "embedded-cpp"],
    bullets: [
      "Developed a paddle-and-ball arcade game in C++ with raylib featuring collision detection, destructible targets, scoring, sound effects, and a multi-scene structure (start, game, end).",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "July 2026 – Present",
    role: "Instructor",
    organization: "National Institute of Business Management (NIBM)",
    location: "Sri Lanka",
  },
];

export const STACK_MATRIX: StackGroup[] = [
  {
    domain: "Languages",
    items: ["Python", "Java", "C++17", "C#", "Embedded C (Arduino)", "SQL", "PL/SQL"],
  },
  {
    domain: "AI & Backend",
    items: ["FastAPI", "Spring Boot", "RAG", "ChromaDB", "PyTorch", "Selenium", "REST APIs"],
  },
  {
    domain: "Frontend & Desktop",
    items: ["React", "Next.js", "WinForms", "WebView2", "HTML/CSS"],
  },
  {
    domain: "Databases & DevOps",
    items: ["PostgreSQL", "SQLite", "Docker", "Git", "GitHub", "CMake", "Typer", "Rich"],
  },
  {
    domain: "Embedded & CS Core",
    items: [
      "ESP32",
      "L298N Motor Driver",
      "PWM Control",
      "3D Design",
      "Dijkstra's Algorithm",
      "Priority Queues",
      "JWT Auth",
      "Automated Testing",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "Reading",
    qualification: "BSc Computing with Applied AI",
    institution: "Coventry University",
  },
  {
    period: "2025 – Present",
    qualification: "Higher National Diploma in Software Engineering",
    institution: "National Institute of Business Management (NIBM)",
  },
  {
    period: "2024 – 2025",
    qualification: "Diploma in Software Engineering",
    institution: "National Institute of Business Management (NIBM)",
  },
  {
    period: "2022 – 2024",
    qualification: "G.C.E. Advanced Level Examination (2 Passes)",
    institution: "Isipathana College, Colombo 05",
  },
  {
    period: "2019 – 2021",
    qualification: "G.C.E. Ordinary Level Examination (6A, 3B)",
    institution: "Boys' School Malabe",
  },
];

export const CERTIFICATIONS: string[] = [
  "Oracle Database Design",
  "Oracle Database Programming with PL/SQL",
  "Oracle Artificial Intelligence with Machine Learning in Java",
  "CCNA (Reading)",
];
