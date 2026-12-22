// Every project on the site. The order here is the order on the page,
// and also the order of the Previous / Next links on project pages.
// `featured: true` puts a project on the home page.

export type ProjectTag = "Full-Stack" | "Applied AI" | "Built with AI" | "Front-End";

export type ProjectSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Project = {
  slug: string; // the end of the page address: /projects/<slug>
  title: string;
  cardText: string; // one line on the project card
  tagline: string; // one line under the title on the project page
  tags: ProjectTag[];
  cardTech: string[]; // short tech row on the card
  tech: string[]; // full tech list on the project page
  context: string;
  dates?: string;
  links: { live?: string; github?: string };
  // Screenshots live in public/projects/<slug>/. The first is the cover.
  images: string[];
  featured: boolean;
  sections: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "globegenius",
    title: "GlobeGenius",
    cardText:
      "AI travel planner: Gemini drafts a day-by-day itinerary, and you accept or reject each change before it’s saved.",
    tagline:
      "An AI travel planner that drafts your trip day by day, and lets you approve every change.",
    tags: ["Full-Stack", "Applied AI"],
    cardTech: ["Next.js", "TypeScript", "Firebase", "Gemini"],
    tech: ["Next.js 15", "React 19", "TypeScript", "Firebase", "Google Gemini", "Leaflet"],
    context: "Team project I finished on my own",
    dates: "Sep 2025 – Dec 2026",
    links: {
      live: "https://globe-genius-ai-beta.vercel.app",
      github: "https://github.com/ruqaiyae/GlobeGeniusAI",
    },
    images: ["/projects/globegenius/cover.jpg"],
    featured: true,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Tell GlobeGenius where you’re going and when, and Gemini plans the trip day by day, with photos, maps and exchange rates. It began in September 2025 as a three-person team project, and I later finished it on my own.",
        ],
      },
      {
        heading: "Features",
        bullets: [
          "A day-by-day itinerary with photos, an interactive map and live exchange rates",
          "Suggestions for how many days to spend in a destination",
          "Ask for changes in plain language, then accept or reject each suggested edit",
          "Share a trip with a read-only link, or export it as a PDF",
          "A guest account with sample trips, so anyone can try every feature without signing up",
        ],
      },
      {
        heading: "Keeping the AI in check",
        paragraphs: [
          "The AI never changes a trip on its own. When you ask for a change, Gemini suggests edits, and you accept or reject each one before anything is saved.",
        ],
      },
      {
        heading: "Security",
        bullets: [
          "All AI and photo requests run on the server, so no API key ever reaches the browser.",
          "Database rules make sure only a trip’s owner can see or change it. A share link opens one trip, read-only.",
        ],
      },
    ],
  },
  {
    slug: "memorease",
    title: "MemorEase",
    cardText:
      "A private vault for family stories, photos, videos and recipes, with JWT auth and family-only access.",
    tagline: "A private vault where families keep their stories, photos, videos and recipes.",
    tags: ["Full-Stack"],
    cardTech: ["React", "Node.js", "Express", "PostgreSQL"],
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Render"],
    context: "LearningFuze capstone",
    dates: "Mar – Apr 2025",
    links: {
      live: "https://memorease-mpqt.onrender.com",
      github: "https://github.com/ruqaiyae/MemorEase",
    },
    images: ["/projects/memorease/cover.jpg"],
    featured: true,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "I built MemorEase so families have one place to keep their traditions, recipes and stories across generations. I took it from idea to deployment on my own.",
        ],
      },
      {
        heading: "Features",
        bullets: [
          "Four kinds of memory: stories, photos, videos and recipes",
          "Create, edit and view memories, including photo and video uploads",
          "Like any memory, and comment on photos and videos",
          "A guest sign-in with a sample “Smith” family, so anyone can explore without signing up",
        ],
      },
      {
        heading: "Security",
        bullets: [
          "Sign-in with JWT authentication and Argon2 password hashing",
          "Family-only access, so members see only their own family’s memories",
        ],
      },
      {
        heading: "How it’s built",
        paragraphs: [
          "A PostgreSQL database designed for stories, photos, videos and recipes, plus likes and comments, served by a Node.js and Express API.",
        ],
      },
      {
        heading: "What’s next",
        paragraphs: [
          "Audio memories, a family tree, time capsules (memories that unlock on a future date), and search and filters.",
        ],
      },
    ],
  },
  {
    slug: "the-family-kitchen",
    title: "The Family Kitchen",
    cardText:
      "150+ family recipes from posts, PDFs and voice notes, in one format, and the AI never fills in gaps.",
    tagline:
      "150+ family recipes from posts, notes, PDFs and voice notes, gathered in one place you can trust.",
    tags: ["Applied AI", "Built with AI"],
    cardTech: ["Next.js", "React", "Supabase"],
    tech: ["Next.js", "React", "Supabase", "Cloudflare Turnstile"],
    context: "Personal project, built with an AI agent (Claude Code)",
    dates: "Aug 2026 – present",
    links: {
      live: "https://the-family-kitchen-app.vercel.app/",
      github: "https://github.com/ruqaiyae/the-family-kitchen",
    },
    images: ["/projects/the-family-kitchen/cover.jpg"],
    featured: true,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "My family’s recipes were scattered across social media posts, handwritten notes, PDFs and voice notes, one of them in Gujarati. The Family Kitchen turns them into one consistent, searchable collection, without letting the AI invent anything.",
        ],
      },
      {
        heading: "How I built it",
        paragraphs: [
          "I directed Claude Code, an AI coding agent, through several build rounds. I wrote the requirements and rules, tested each release on my iPhone, and refined the navigation and layout based on that testing. The AI wrote the code.",
        ],
      },
      {
        heading: "Features",
        bullets: [
          "Recipes organized by theme, with cuisine tags and filters",
          "A meal calendar that asks before replacing a meal you’ve already planned",
          "A weekly grocery list that scales servings, combines duplicate ingredients and keeps a searchable purchase history",
          "Mobile-first design, built for use in the kitchen",
        ],
      },
      {
        heading: "Keeping the AI in check",
        paragraphs: [
          "The AI never fills gaps. A recipe with missing details is labeled incomplete and links back to its original source. It can be completed later, once the missing details are found.",
        ],
      },
    ],
  },
  {
    slug: "home-haven",
    title: "Home Haven",
    cardText:
      "Move-in dashboard for milestones, purchases, services and a budget where each payment counts once.",
    tagline:
      "A private dashboard for managing a household move: milestones, purchases, services and expenses.",
    tags: ["Built with AI"],
    cardTech: ["ChatGPT Sites"],
    tech: ["ChatGPT Sites"],
    context: "Personal project, built with an AI agent",
    dates: "Oct 2026",
    links: { live: "https://home-haven.endlessjuice2.chatgpt.site/" },
    images: ["/projects/home-haven/cover.jpg"],
    featured: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Moving house means juggling deadlines, purchases and service providers at once. Home Haven puts them all on one dashboard, with the time-sensitive work first.",
        ],
      },
      {
        heading: "Features",
        bullets: [
          "A date-ordered milestone timeline, with categories like closing, utilities, packing and address changes",
          "Room-by-room planning, a shopping shortlist, a notebook, a weekly routine tracker (like bin day) and a style palette",
          "A shopping-list PDF generated from your tracked items",
        ],
      },
      {
        heading: "How it evolved",
        paragraphs: [
          "As the scope grew, I split the workflow into Products (by room, status and retailer) and Services (provider, dates and payments), because each needed different fields. Service payments link to the budget so each payment counts once, and existing budget records stayed intact through the redesign.",
        ],
      },
      {
        heading: "Keeping the AI in check",
        paragraphs: [
          "When a price is missing, the PDF shows “Not recorded” instead of estimating one.",
        ],
      },
    ],
  },
  {
    slug: "aquaquest",
    title: "AquaQuest",
    cardText: "Dive-site finder that combines four public APIs, plus a personal dive logbook.",
    tagline: "Find dive sites by country, check the weather, and keep a personal dive logbook.",
    tags: ["Front-End"],
    cardTech: ["TypeScript", "HTML", "CSS"],
    tech: ["TypeScript", "HTML", "CSS"],
    context: "LearningFuze Level 1 graduation project",
    links: {
      live: "https://ruqaiyae.github.io/AquaQuest/",
      github: "https://github.com/ruqaiyae/AquaQuest",
    },
    images: ["/projects/aquaquest/cover.jpg"],
    featured: false,
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "AquaQuest helps divers plan where to go next. It combines four public APIs (dive sites, dive centers, location lookup and weather) into one search.",
        ],
      },
      {
        heading: "Features",
        bullets: [
          "Search for dive sites and dive centers by country",
          "Weather for each location",
          "A personal dive logbook",
        ],
      },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

// Previous and next project, wrapping around at either end.
export function getNeighbors(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return {
    previous: projects[(i - 1 + n) % n],
    next: projects[(i + 1) % n],
  };
}
