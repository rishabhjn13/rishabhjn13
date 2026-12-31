import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  }),
});

const db = getFirestore();
const now = new Date().toISOString();

// ── Projects ─────────────────────────────────────────────────────────
const projects = [
  {
    slug: "grimoire-multi-format-voice-rag-app",
    title: "Grimoire",
    tagline: "Multi-Format Voice-Enabled RAG App",
    description:
      "A powerful Retrieval-Augmented Generation app that lets you chat with PDF, DOCX, Markdown, and TXT documents using Gemini embeddings, Supabase vector storage, Groq LLM streaming with page citations, and a full STT/TTS voice pipeline.",
    year: "2026",
    role: "Full Stack Developer",
    status: "Live",
    tags: ["RAG", "Voice AI", "Groq", "Supabase"],
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Google Gemini",
      "Groq",
      "Zustand",
      "Tailwind CSS",
    ],
    liveUrl: "https://grimoire-theta-gray.vercel.app",
    githubUrl: "https://github.com/rishabhjn13/grimoire",
    highlights: [
      "Multi-Format Document RAG: Upload PDF, DOCX, Markdown, and TXT files, generate embeddings with Gemini, and retrieve chunks from Supabase.",
      "Streaming Chat with Citations: Real-time streamed Groq LLM responses with page citation chips and expandable source previews via x-sources headers.",
      "Cross-Browser Voice Input (STT): Captures audio via MediaRecorder and transcribes via /api/transcribe using Groq's whisper-large-v3-turbo.",
      "Backend Text-to-Speech (TTS): Synthesizes natural audio via /api/tts using Groq's canopylabs/orpheus-v1-english, bypassing empty browser voice lists on Linux/Codespaces.",
      "Smart Auto-Speak & TPM Safety: Reads replies aloud only for voice queries (fromVoice: true), stripping markdown/citations and trimming at sentence boundaries (up to 800 chars) for Groq's 1,200 TPM limit.",
      "Apple-Inspired UI: Dark mode default with iOS-style theme switch, frosted sticky header, color-coded file icons, and collapsible sidebar (Ctrl/Cmd + B).",
    ],
    accent: "bg-[#111]",
    accentHex: "#111111",
    index: "01",
    indexOrder: 1,
    images: [],
  },
  {
    slug: "crewbasket-collaborative-quick-commerce-store",
    title: "Crewbasket",
    tagline: "Collaborative Quick-Commerce Platform",
    description:
      "A full-stack quick-commerce and collaborative shopping platform built with Next.js (App Router), Zustand, and Amazon DynamoDB. Shop solo or create shared baskets, invite friends with a code, manage roles, and check out seamlessly.",
    year: "2026",
    role: "Full Stack Developer",
    status: "Live",
    tags: ["Fuse.js", "NoSQL", "Easy-to-Operate"],
    stack: ["Next.js", "TypeScript", "AWS", "DynamoDB", "Cognito", "Fuse.js"],
    liveUrl: "https://crewbasket.vercel.app/",
    githubUrl: "https://github.com/rishabhjn13/CrewBasket",
    highlights: [
      "Solo & Shared Baskets: Create personal baskets or shared crew baskets with unique invite codes.",
      "Join via Invite Code: Join existing shared baskets directly from the baskets modal using a shareable code.",
      "Role-Based Access Control: Maintain permissions across owner, member, and viewer roles on both API routes and UI.",
      "State Management: Powered by Zustand (useBasketStore & useBasketsStore) with optimistic updates and automatic rollback on failure.",
      "Product Catalog: Searchable catalog seeded from Kaggle datasets with pricing, discounts, and product imagery.",
    ],
    accent: "bg-[#111]",
    accentHex: "#111111",
    index: "02",
    indexOrder: 2,
    images: [
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/login.png",
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/signup.png",
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/basket-modal.png",
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/basket-detail.png",
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/search-1.png",
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/checkout-56.png",
    ],
  },
  {
    slug: "whisper-flow-web-ai-dictation",
    title: "Whisper Flow (Web)",
    tagline: "Multimodal Voice-to-Text Pipeline",
    description:
      "A web adaptation of Whisper Flow powered by Next.js and the Groq SDK. It transcribes or translates spoken audio using Whisper Large v3 models, then refines raw speech into clean, structured text across multiple modes with zero filler words.",
    year: "2026",
    role: "Full Stack Developer",
    status: "Live",
    tags: ["GenAI", "Speech-to-Text", "Groq"],
    stack: ["Next.js", "TypeScript", "Groq SDK", "Whisper v3", "LLM"],
    liveUrl: "https://whisper-web-clone.vercel.app/",
    githubUrl: "https://github.com/rishabhjn13/whisper-flow-web",
    highlights: [
      "Two-Stage AI Pipeline: Processes uploaded audio through a Next.js API route (POST) powered by the Groq SDK for low-latency inference.",
      "Transcription & Translation: Uses whisper-large-v3-turbo for English transcription and whisper-large-v3 for automatic translation.",
      "LLM Text Refinement: Chains raw transcripts into openai/gpt-oss-20b (temperature: 0.2) to fix grammar, strip filler words, and resolve self-corrections.",
      "Mode-Specific Prompts: Supports three distinct output modes—casual text, professional email, and concise bullet points.",
      "Clean Error Handling: Validates uploaded audio files and gracefully handles empty transcripts or API failures.",
    ],
    accent: "bg-[#111]",
    accentHex: "#111111",
    index: "03",
    indexOrder: 3,
    images: [],
  },
  {
    slug: "pensieve",
    title: "Pensieve MultiTool",
    tagline: "Multi tool applicaation for productivity.",
    description:
      "About Pensieve is a modern, full‑stack developer toolkit built with Next.js and TypeScript, featuring a secure TOTP-authenticated dashboard and a suite of productivity tools like a AI Notepad and Cloud Vault. It integrates cloud backends such as Firebase and Supabase to provide seamless data storage, real-time updates, and AI-powered text summarization.",
    year: "2026",
    role: "Full Stack Engineer",
    status: "Live",
    tags: ["Real-time", "Collaboration", "AI"],
    stack: [
      "Next.js",
      "Yjs",
      "WebRTC",
      "Monaco Editor",
      "OpenAI API",
      "Supabase",
    ],
    liveUrl: "https://dev-kit-flax.vercel.app",
    githubUrl: "https://github.com/rishabhjn13/Pensieve",
    highlights: [
      "TOTP-authenticated dashboard for secure access",
      "AI Notepad with GPT-powered text summarization",
      "Cloud Vault backed by Firebase and Supabase for real-time storage",
      "Unified productivity toolkit built with Next.js and TypeScript",
    ],
    accent: "bg-[#0f3460]",
    accentHex: "#0f3460",
    index: "04",
    indexOrder: 4,
    images: [
      "https://github.com/rishabhjn13/Pensieve/raw/master/public/screenshots/1.png",
      "https://github.com/rishabhjn13/Pensieve/raw/master/public/screenshots/2.png",
      "https://github.com/rishabhjn13/Pensieve/raw/master/public/screenshots/3.png",
    ],
  },
  {
    slug: "wavify-music-player",
    title: "Wavify Music Player",
    tagline: "Local-first music streaming and playlist platform",
    description:
      "A local-first full-stack music player built with React and FastAPI. Wavify integrates YouTube Music metadata and yt-dlp for music search and playback, while providing playlist management, liked songs, recently played tracking, and real-time audio visualization.",
    year: "2026",
    role: "Full Stack Developer",
    status: "Live",
    tags: ["Music Streaming", "Local-First", "REST API"],
    stack: [
      "React",
      "Vite",
      "FastAPI",
      "SQLite",
      "Zustand",
      "ytmusicapi",
      "yt-dlp",
    ],
    githubUrl: "https://github.com/rishabhjn13/Wavify-Player-Frontend",
    highlights: [
      "Built a local-first music streaming platform with YouTube Music search and audio playback",
      "Implemented playlist CRUD, liked songs, recently played tracking, and queue management",
      "Designed layered state architecture using Zustand and React Context with optimistic UI updates",
      "Added real-time audio frequency visualization using the Web Audio API",
    ],
    accent: "bg-[#111]",
    accentHex: "#111111",
    index: "05",
    indexOrder: 5,
    images: [
      "https://github.com/rishabhjn13/Wavify-Player-Frontend/raw/master/public/screenshots/1.png",
      "https://github.com/rishabhjn13/Wavify-Player-Frontend/raw/master/public/screenshots/2.png",
      "https://github.com/rishabhjn13/Wavify-Player-Frontend/raw/master/public/screenshots/3.png",
    ],
  },
  {
    slug: "retail-demand-forecasting",
    title: "Retail Demand Forecasting",
    tagline: "End-to-end machine learning demand forecasting system",
    description:
      "A comprehensive data science project that predicts product demand from product, region, price, and calendar features. The project covers data validation, exploratory analysis, feature engineering, model comparison, deployment, automated testing, and business reporting.",
    year: "2026",
    role: "Data Scientist",
    status: "Live",
    tags: ["Machine Learning", "Forecasting", "Deployment"],
    stack: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
      "Flask",
      "Jupyter",
    ],
    githubUrl:
      "https://github.com/rishabhjn13/DevelopersArena-WeeklyTasks/tree/master/Week%2012",
    highlights: [
      "Built an end-to-end demand forecasting pipeline with data validation, EDA, and feature engineering",
      "Compared Linear Regression, Random Forest, and Gradient Boosting, achieving 2.32-unit MAE with Random Forest",
      "Deployed the trained model as a Flask REST API with an interactive client-side dashboard",
      "Implemented automated pipeline and API testing with 8/8 deployment tests passing",
    ],
    accent: "bg-[#1a1a2e]",
    accentHex: "#1a1a2e",
    index: "06",
    indexOrder: 6,
    images: [
      "https://github.com/rishabhjn13/DevelopersArena-WeeklyTasks/raw/master/Week%2012/screenshots/01_revenue_by_product_region.png",
      "https://github.com/rishabhjn13/DevelopersArena-WeeklyTasks/raw/master/Week%2012/screenshots/05_model_comparison.png",
      "https://github.com/rishabhjn13/DevelopersArena-WeeklyTasks/raw/master/Week%2012/screenshots/07_actual_vs_predicted.png",
    ],
  },
  {
    slug: "openai-api-tester-tool",
    title: "OpenAI API Testing Tool",
    tagline: "Test your OpenAI api easily with Ollama",
    description:
      "Automatically generates test cases for your APIs using a local Ollama model. Streamline API validation, reduce manual testing, and integrate seamlessly with your development workflow.",
    year: "2025",
    role: "Backend Engineer",
    status: "Archived",
    tags: ["Ollama", "OpenAI", "Node.js"],
    stack: [
      "react.js",
      "axios",
      "socket-io",
      "multer",
      "zod-validation",
      "tailwindcss",
      "winston",
    ],
    githubUrl: "https://github.com/rishabhjn13/OpenAPI-Testing-Tool",
    highlights: [
      "Auto-generates test cases for APIs using a local Ollama model",
      "Real-time request inspection via Socket.io",
      "File upload support through Multer for multipart API testing",
      "Zod-based schema validation with structured Winston logging",
    ],
    accent: "bg-[#1a1a2e]",
    accentHex: "#1a1a2e",
    index: "07",
    indexOrder: 7,
    images: [
      "https://github.com/rishabhjn13/OpenAPI-Testing-Tool/raw/master/images/1.png",
      "https://github.com/rishabhjn13/OpenAPI-Testing-Tool/raw/master/images/2.png",
      "https://github.com/rishabhjn13/OpenAPI-Testing-Tool/raw/master/images/3.png",
      "https://github.com/rishabhjn13/OpenAPI-Testing-Tool/raw/master/images/4.png",
    ],
  },
];

// ── Certificates ─────────────────────────────────────────────────────
const certificates = [
  {
    id: "freecodecamp-microsoft",
    title: "Foundational C# with Microsoft",
    issuer: "Microsoft / freeCodeCamp",
    issuerLogo:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20210729021049",
    date: "Feb 2024",
    expiry: "",
    verifyUrl:
      "https://freecodecamp.org/certification/rishabhjn13/foundational-c-sharp-with-microsoft",
    level: "Associate",
    skills: ["C#", "Microsoft", "VSCode", "OOPS"],
    featured: true,
    order: 1,
  },
  {
    id: "freecodecamp-javascript-dsa",
    title: "Legacy JavaScript Algorithms and Data Structures V8",
    issuer: "freeCodeCamp",
    issuerLogo:
      "https://design-style-guide.freecodecamp.org/img/fcc_secondary_small.svg",
    date: "May 2025",
    verifyUrl:
      "https://freecodecamp.org/certification/rishabhjn13/javascript-algorithms-and-data-structures-v8",
    level: "Professional",
    skills: ["React", "HTML/CSS", "JS", "DSA"],
    featured: true,
    order: 2,
  },
  {
    id: "freeCodeCamp-responsive-web-design",
    title: "Legacy Responsive Web Design V8 Certification",
    issuer: "freeCodeCamp",
    issuerLogo:
      "https://design-style-guide.freecodecamp.org/img/fcc_secondary_small.svg",
    date: "Feb 2024",
    verifyUrl:
      "https://freecodecamp.org/certification/rishabhjn13/responsive-web-design",
    level: "Specialization",
    skills: ["UX Research", "Wireframing", "Prototyping", "Figma"],
    featured: false,
    order: 3,
  },
  {
    id: "freeCodeCamp-backend-api",
    title: "Back-End Development and APIs v8",
    issuer: "freeCodeCamp",
    issuerLogo:
      "https://design-style-guide.freecodecamp.org/img/fcc_secondary_small.svg",
    date: "May 2025",
    verifyUrl:
      "https://freecodecamp.org/certification/rishabhjn13/back-end-development-and-apis",
    level: "Professional",
    skills: ["Backend Servers", "HTTP Servers", "Exress.js", "RESTapi"],
    featured: false,
    order: 4,
  },
  {
    id: "simplilearn-introduction-mongodb",
    title: "Introduction to MongoDB",
    issuer: "Simplilearn",
    issuerLogo:
      "https://images.yourstory.com/cs/images/companies/sim-1591353283921.jpg?fm=auto&ar=1%3A1&mode=fill&fill=solid&fill-color=fff&format=auto&w=1920&q=85",
    date: "Jun 2026",
    level: "Course",
    skills: ["MongoDB", "NoSQL", "Database"],
    featured: false,
    verifyUrl: "https://simpli-web.app.link/e/0Jlph4XUB3b",
    order: 5,
  },
  {
    id: "be10x-ai-tools-workshop",
    title: "AI Tools Workshop Completion Certificate",
    issuer: "Be10x",
    issuerLogo:
      "https://s3-eu-west-1.amazonaws.com/tpd/logos/64281ff2228ebef73094a229/0x0.png",
    verifyUrl:
      "https://drive.google.com/file/d/1TT0sE_enk3KTP2vTF6Zn-AaHXb1r_Iax/view?usp=sharing",
    date: "Feb 2026",
    level: "Course",
    skills: ["AI Tools", "Generative AI", "Productivity"],
    featured: false,
    order: 6,
  },
  {
    id: "uniconverge-industrial-visit",
    title: "Industrial Visit Certificate",
    issuer: "UniConverge Technologies Pvt. Ltd., Noida",
    issuerLogo:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv2exQU9rKo7vEu4ZyBr0uQZ85nO-Ti6RoVc874r3ZZ8SLkSqQQ8teeMwO",
    date: "Jan 2026",
    level: "Course",
    skills: ["Industry Exposure", "Technology", "Professional Development"],
    featured: false,
    verifyUrl:
      "https://drive.google.com/file/d/1FdTxM_bgsIQpYCXRutJMAPWyN_h9NseU/view?usp=sharing",
    order: 7,
  },
];

// ── Tech Categories ──────────────────────────────────────────────────
const techCategories = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Building responsive and interactive user experiences",
    order: 1,
    items: [
      { name: "React", icon: "devicon-react-original", proficiency: "Advanced", years: 2, note: "Primary UI library" },
      { name: "Next.js", icon: "devicon-nextjs-plain", proficiency: "Advanced", years: 2, note: "Full-stack React framework" },
      { name: "TypeScript", icon: "devicon-typescript-plain", proficiency: "Intermediate", years: 1.5, note: "Type-safe application development" },
      { name: "JavaScript", icon: "devicon-javascript-plain", proficiency: "Advanced", years: 3, note: "Core web development" },
      { name: "Tailwind CSS", icon: "devicon-tailwindcss-original", proficiency: "Advanced", years: 2, note: "Utility-first styling" },
      { name: "Zustand", icon: "devicon-react-original", proficiency: "Intermediate", years: 1, note: "Client-side state management" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    description: "Designing APIs, services, and application logic",
    order: 2,
    items: [
      { name: "Node.js", icon: "devicon-nodejs-plain", proficiency: "Advanced", years: 2, note: "Backend runtime" },
      { name: "Express.js", icon: "devicon-express-original", proficiency: "Advanced", years: 2, note: "REST API development" },
      { name: "FastAPI", icon: "devicon-fastapi-plain", proficiency: "Intermediate", years: 1, note: "Python API development" },
      { name: "Flask", icon: "devicon-flask-original", proficiency: "Intermediate", years: 1, note: "Lightweight Python APIs" },
      { name: "Python", icon: "devicon-python-plain", proficiency: "Advanced", years: 3, note: "Data science, automation & backend" },
    ],
  },
  {
    id: "data-ai",
    label: "Data & AI",
    description: "Data analysis, machine learning, and AI-powered applications",
    order: 3,
    items: [
      { name: "Pandas", icon: "devicon-pandas-plain", proficiency: "Advanced", years: 1, note: "Data cleaning & analysis" },
      { name: "NumPy", icon: "devicon-numpy-plain", proficiency: "Intermediate", years: 1, note: "Numerical computing" },
      { name: "Scikit-learn", icon: "devicon-scikitlearn-plain", proficiency: "Intermediate", years: 1, note: "Machine learning workflows" },
      { name: "Jupyter", icon: "devicon-jupyter-plain", proficiency: "Advanced", years: 1, note: "Data science experimentation" },
      { name: "Ollama", icon: "devicon-ollama-plain", proficiency: "Intermediate", years: 1, note: "Local LLM integration" },
    ],
  },
  {
    id: "database",
    label: "Database & BaaS",
    description: "Managing application data and cloud-backed storage",
    order: 4,
    items: [
      { name: "DynamoDB", icon: "devicon-dynamodb-plain", proficiency: "Intermediate", years: 1, note: "AWS NoSQL database" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain", proficiency: "Intermediate", years: 1, note: "Relational database" },
      { name: "MongoDB", icon: "devicon-mongodb-plain", proficiency: "Intermediate", years: 1, note: "NoSQL document database" },
      { name: "Firebase", icon: "devicon-firebase-plain", proficiency: "Advanced", years: 1.5, note: "Authentication & cloud services" },
      { name: "Firestore", icon: "devicon-firebase-plain", proficiency: "Advanced", years: 1.5, note: "Cloud NoSQL database" },
      { name: "Supabase", icon: "devicon-supabase-plain", proficiency: "Intermediate", years: 1, note: "Postgres BaaS & storage" },
    ],
  },
  {
    id: "apis-tools",
    label: "APIs & Developer Tools",
    description: "Tools for building, testing, and integrating applications",
    order: 5,
    items: [
      { name: "REST APIs", icon: "devicon-fastapi-plain", proficiency: "Advanced", years: 2, note: "API design & integration" },
      { name: "OpenAPI", icon: "devicon-swagger-plain", proficiency: "Intermediate", years: 1, note: "API specification & testing" },
      { name: "Postman", icon: "devicon-postman-plain", proficiency: "Advanced", years: 2, note: "API testing & debugging" },
      { name: "Git", icon: "devicon-git-plain", proficiency: "Advanced", years: 3, note: "Version control" },
      { name: "GitHub", icon: "devicon-github-original", proficiency: "Advanced", years: 3, note: "Source control & collaboration" },
      { name: "VS Code", icon: "devicon-vscode-plain", proficiency: "Advanced", years: 3, note: "Primary development environment" },
    ],
  },
  {
    id: "deployment",
    label: "Deployment & Cloud",
    description: "Deploying and running applications",
    order: 6,
    items: [
      { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark", proficiency: "Intermediate", years: 1, note: "Cognito, DynamoDB & IAM" },
      { name: "Vercel", icon: "devicon-vercel-original", proficiency: "Advanced", years: 2, note: "Frontend & Next.js deployment" },
      { name: "Linux", icon: "devicon-linux-plain", proficiency: "Intermediate", years: 2, note: "Development & server environment" },
    ],
  },
];

// ── Site Config (Contact, Footer, Status Card) ───────────────────────
const email = process.env.NEXT_PUBLIC_EMAIL_ADDRESS || "";
const github = process.env.NEXT_PUBLIC_GITHUB_LINK || "#";
const linkedin = process.env.NEXT_PUBLIC_LINKEDIN_LINK || "#";

const contactConfig = {
  methods: [
    { id: "email", label: "Email", value: email, href: `mailto:${email}`, icon: "mail", cta: "Send a mail" },
    { id: "github", label: "GitHub", value: "github.com/rishabhjn13", href: github, icon: "github", cta: "View profile" },
    { id: "linkedin", label: "LinkedIn", value: "linkedin.com/in/rishabhjn13", href: linkedin, icon: "linkedin", cta: "Connect" },
    { id: "location", label: "Based in", value: "India · Remote-friendly", href: "https://www.google.com/", icon: "location", cta: "Available worldwide" },
  ],
  meta: {
    availabilityLabel: "Open to work",
    availabilityNote: "Available for freelance, contract & full-time roles",
    responseTime: "Usually replies within 24 hrs",
    headline: "Let's build something",
    subline: "Have a project in mind, a question, or just want to say hi? My inbox is open.",
  },
};

const footerConfig = {
  columns: [
    {
      heading: "Navigate",
      links: [
        { label: "Home", href: "#home" },
        { label: "Projects", href: "#projects" },
        { label: "Tech Stack", href: "#tech-stack" },
        { label: "Certificates", href: "#certificates" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      heading: "Connect",
      links: [
        { label: "GitHub", href: github },
        { label: "LinkedIn", href: linkedin },
        { label: "Email", href: `mailto:${email}` },
      ],
    },
    {
      heading: "Work",
      links: [
        { label: "Resume (PDF)", href: "/resume.pdf" },
        { label: "Case Studies", href: "#projects" },
        { label: "Open Source", href: github },
        { label: "Blog", href: "/blog" },
      ],
    },
  ],
  meta: {
    tagline: "Building elegant web experiences — one commit at a time.",
    copyright: `© ${new Date().getFullYear()} Rishabh Jain. All rights reserved.`,
    statusLabel: "Open to work",
    madeWith: "Next.js · TypeScript · Tailwind",
  },
};

const statusCard = {
  label: "Latest shipped",
  title: "Grimoire — Voice-Enabled RAG App",
  description:
    "Multi-format document chat (PDF, DOCX, MD, TXT) with Gemini embeddings, Supabase vector search, streamed Groq citations, and full STT/TTS voice support.",
};

// ── Seed in a Single Batch ───────────────────────────────────────────
async function seed() {
  const batch = db.batch();

  for (const project of projects) {
    batch.set(db.collection("projects").doc(project.slug), {
      ...project,
      updatedAt: now,
    });
  }

  for (const cert of certificates) {
    batch.set(db.collection("certificates").doc(cert.id), {
      ...cert,
      updatedAt: now,
    });
  }

  for (const cat of techCategories) {
    batch.set(db.collection("tech_categories").doc(cat.id), {
      ...cat,
      updatedAt: now,
    });
  }

  batch.set(db.collection("site_config").doc("contact"), { ...contactConfig, updatedAt: now });
  batch.set(db.collection("site_config").doc("footer"), { ...footerConfig, updatedAt: now });
  batch.set(db.collection("site_config").doc("status_card"), { ...statusCard, updatedAt: now });

  await batch.commit();
  console.log(
    `Seeded ${projects.length} projects, ${certificates.length} certificates, ${techCategories.length} tech categories, and 3 site_config docs.`
  );
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
