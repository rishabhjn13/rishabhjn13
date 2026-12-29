export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  year: string;
  role: string;
  status: "Live" | "In Progress" | "Archived";
  tags: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
  accent: string; // tailwind bg class for card accent bar
  accentHex: string; // raw hex for dynamic styles
  index: string; // zero-padded display number
  images?: string[];
};

export const projects: Project[] = [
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
      "Product Catalog: Searchable catalog seeded from Kaggle datasets with pricing, discounts, and product imagery."
    ],
    accent: "bg-[#111]",
    accentHex: "#111111",
    index: "01",
    images: [
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/login.png",
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/signup.png",
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/basket-modal.png",
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/basket-detail.png",
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/search-1.png",
      "https://github.com/rishabhjn13/CrewBasket/raw/main/docs/screenshots/checkout-56.png"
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
    index: "02",
    images: [
      "https://github.com/rishabhjn13/OpenAPI-Testing-Tool/raw/master/images/1.png",
      "https://github.com/rishabhjn13/OpenAPI-Testing-Tool/raw/master/images/2.png",
      "https://github.com/rishabhjn13/OpenAPI-Testing-Tool/raw/master/images/3.png",
      "https://github.com/rishabhjn13/OpenAPI-Testing-Tool/raw/master/images/4.png",
    ],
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
    index: "03",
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
    index: "04",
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
    images: [
      "https://github.com/rishabhjn13/DevelopersArena-WeeklyTasks/raw/master/Week%2012/screenshots/01_revenue_by_product_region.png",
      "https://github.com/rishabhjn13/DevelopersArena-WeeklyTasks/raw/master/Week%2012/screenshots/05_model_comparison.png",
      "https://github.com/rishabhjn13/DevelopersArena-WeeklyTasks/raw/master/Week%2012/screenshots/07_actual_vs_predicted.png",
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
      "Clean Error Handling: Validates uploaded audio files and gracefully handles empty transcripts or API failures."
    ],
    accent: "bg-[#111]",
    accentHex: "#111111",
    index: "02",
    images: [],
  },

];
