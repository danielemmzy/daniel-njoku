export const skills = [
  "Python", "FastAPI", "Django", "Flask", "Node.js", "Spring Boot", "Java",
  "TypeScript", "GraphQL", "React", "Next.js", "React Native", "Flutter",
  "Tailwind CSS", "PostgreSQL", "MongoDB", "Redis", "SQLAlchemy", "Prisma",
  "PyTorch", "TensorFlow", "Scikit-learn", "NumPy", "Pandas", "Docker",
  "AWS", "Vercel", "Git", "GitHub Actions", "Jest", "Cypress",
];

export const skillGroups = [
  { title: "Backend & APIs", skills: ["Python", "FastAPI", "Django REST Framework", "Flask", "Node.js", "Spring Boot", "GraphQL"] },
  { title: "AI & data", skills: ["PyTorch", "TensorFlow", "Scikit-learn", "Pandas", "NumPy", "Data preprocessing", "Model evaluation"] },
  { title: "Frontend & mobile", skills: ["React", "Next.js", "React Native", "Flutter", "TypeScript", "Tailwind CSS"] },
  { title: "Data & delivery", skills: ["PostgreSQL", "MongoDB", "Redis", "Docker", "AWS", "GitHub Actions", "Jest", "Cypress"] },
];

export const projects = [
  {
    number: "01",
    title: "InvoiAI",
    role: "Software engineering · Finance workflows",
    category: "Fintech · Accounts payable",
    period: "2025 — 2026",
    description: "A finance workspace for reviewing invoices, managing accounts payable, procurement and reconciliation, with a responsive overview and work queue.",
    image: "/projects/invoiai-desktop-mobile.png",
    imageAlt: "InvoiAI finance dashboard on desktop and mobile",
    tags: ["Finance", "Invoice workflows", "Accounts payable", "Dashboard"],
    link: null,
  },
  {
    number: "02",
    title: "Vivid Gen",
    role: "AI product engineering",
    category: "Generative AI · SaaS",
    period: "2025 — 2026",
    description: "An AI video and text-to-speech platform built around custom PyTorch models, avatar and dubbing APIs, GPU inference, and a credit-based billing system.",
    image: "/projects/vividgen-desktop-mobile.png",
    imageAlt: "Vivid Gen AI video generation interface",
    tags: ["Python", "FastAPI", "React", "PyTorch", "Modal", "PostgreSQL"],
    link: null,
  },
  {
    number: "03",
    title: "ClinRef",
    role: "Backend & AI engineering",
    category: "Health tech · Retrieval-augmented generation",
    period: "2026",
    description: "A medical reference workspace with a FastAPI and PostgreSQL backend, pgvector retrieval, embeddings, reranking, citation verification and safety checks. Docker and evaluation tooling support the backend. The planned architecture includes Next.js, Terraform, Clerk, Redis, ARQ, Stripe and observability.",
    image: "/projects/clinref-dashboard.svg",
    imageAlt: "ClinRef medical reference workspace dashboard on desktop and mobile",
    tags: ["FastAPI", "PostgreSQL", "pgvector", "RAG", "Reranking", "Docker", "Terraform (planned)"],
    link: null,
  },
  {
    number: "04",
    title: "Health 101",
    role: "Backend & AI engineering",
    category: "Health tech · AI",
    period: "2025 — 2026",
    description: "A health mobile app with a secure backend and real-time features, including heart-failure prediction models built with PyTorch and REST APIs powered by FastAPI.",
    image: "/projects/health101.png",
    imageAlt: "Health 101 mobile app project",
    tags: ["Flutter", "FastAPI", "GraphQL", "PyTorch", "PostgreSQL", "Redis"],
    link: "https://github.com/danielemmzy/health101",
    linkLabel: "View on GitHub",
  },
  {
    number: "05",
    title: "AI Clipper SaaS",
    role: "AI product engineering",
    category: "AI · Media tools",
    period: "2024 — 2025",
    description: "A studio for turning long recordings into vertical, captioned clips. Upload a source, review ranked moments and approve cuts before rendering.",
    image: "/projects/clipper-flat-teal-portfolio.png",
    imageAlt: "Clipper Studio source upload and clip review dashboard on desktop and mobile",
    tags: ["AI", "Video processing", "Captions", "Media workflow"],
    link: null,
  },
];

export const experience = [
  {
    period: "",
    role: "Founder & Software Engineer",
    company: "InvoiAI",
    location: "",
    highlights: [
      "Founded and developed an AI-powered accounts payable workspace covering invoice intake, procurement, three-way matching and reconciliation to reduce manual financial work.",
      "Designed safeguards for tenant isolation, secure approvals and retry-safe financial transactions.",
      "Coordinated staged verification. An integrated frontend baseline passed 598 unit and 347 browser tests.",
    ],
    technologies: ["FastAPI", "Next.js", "PostgreSQL", "AI document processing", "Tenant isolation", "Idempotent workflows"],
  },
  {
    period: "Nov 2024 — Oct 2026",
    role: "Developer Relations Engineer",
    company: "Identiko Integrated Solutions",
    location: "Full-time · Remote, Lagos, Nigeria",
    highlights: [
      "Created reusable code examples and technical documentation to help developers integrate product features and support product adoption.",
      "Worked with engineering and product teams to resolve defects, troubleshoot integrations and turn customer feedback into product improvements.",
      "Supported developer education and knowledge-sharing to strengthen engagement and help users get more value from the product.",
    ],
    technologies: ["Technical documentation", "Code examples", "Developer education", "Integration support"],
  },
  {
    period: "Aug 2023 — Mar 2024",
    role: "Software Engineering Intern",
    company: "Genesys Tech Hub",
    location: "Enugu, Nigeria",
    highlights: [
      "Helped build and test a customer sales funnel and rebuild website sections to improve the buying journey and support lead conversion.",
      "Contributed implementation and debugging fixes to an RTB initiative and helped update features during a technology transition.",
      "Tested backend services and API endpoints, troubleshooting defects with the engineering team before delivery.",
    ],
    technologies: ["Backend services", "REST APIs", "Web development", "Debugging"],
  },
  {
    period: "Jan 2021 — Apr 2023",
    role: "IT Help Desk Support",
    company: "SpecsTech Africa Solutions",
    location: "On-site · Enugu, Nigeria",
    highlights: [
      "Resolved hardware, software and network tickets, installed and upgraded operating systems and applications.",
      "Administered Microsoft Office and user accounts, maintained backups and monitored systems to protect data availability.",
      "Maintained IT asset records and coordinated equipment repairs, supporting reliable daily operations and audit-ready documentation.",
      "Managed company website updates and social media schedules. Analysed campaign performance in Excel to guide content and lead generation.",
    ],
    technologies: ["IT support", "Networking", "Microsoft Office", "Data backups", "Excel", "Website management"],
  },
  {
    period: "Feb 2019 — Oct 2020",
    role: "DStv Installer & Technical Support",
    company: "Micgrand Resource Limited",
    location: "On-site · Port Harcourt, Nigeria",
    highlights: [
      "Installed and configured DStv satellite dishes and decoders, resolving signal and reception issues to restore customer access.",
      "Provided help-desk troubleshooting and equipment guidance to support customer satisfaction and service continuity.",
    ],
    technologies: ["Satellite installation", "Decoder configuration", "Signal troubleshooting", "Technical support"],
  },
];

export const testimonials = [
  {
    quote: "Daniel communicates really well and actually listens. I wanted an eCommerce app, but what I got was way better than I expected. He added features I hadn't thought about, like proper analytics and smoother checkout flows.",
    author: "Agatha Chen",
    role: "Ecommerce Business Owner",
  },
  {
    quote: "Daniel helped me build a delivery tracking app with live tracking and real-time updates. He explained things in a way I could understand, and the system has stayed stable as more users joined.",
    author: "Michael Rodriguez",
    role: "Logistics Startup Founder",
  },
  {
    quote: "We worked with Daniel on a health-related app with AI features. He built the APIs, connected everything, and improved the way data was presented on the dashboard. He thinks beyond just coding.",
    author: "Dr. Anita Verma",
    role: "HealthTech Entrepreneur",
  },
  {
    quote: "Working with Daniel was smooth from start to finish. He built our SaaS platform with dashboards, real-time updates, and user roles. Communication was clear throughout.",
    author: "Laura Bennett",
    role: "SaaS Product Manager",
  },
];

export const process = [
  { number: "01", title: "Understand", description: "Get close to the problem, the people using the product, and what success needs to look like." },
  { number: "02", title: "Shape", description: "Turn the requirements into a clear system design, data model, and practical delivery plan." },
  { number: "03", title: "Build", description: "Ship reliable APIs and thoughtful product features in small, reviewable steps." },
  { number: "04", title: "Improve", description: "Measure what matters, fix the rough edges, and keep the product ready for real use." },
];
