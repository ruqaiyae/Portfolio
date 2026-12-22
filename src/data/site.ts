// Site-wide content: your name, links, and the text for the Hero, About,
// Skills and Contact sections. Edit the words here; the design reads them.

export const site = {
  name: "Ruqaiya Electricwala",
  shortName: "Ruqaiya",
  initials: "RE",
  role: "Full-Stack Developer",
  email: "ruqaiyaelectricwala@gmail.com",
  github: "https://github.com/ruqaiyae",
  linkedin: "https://www.linkedin.com/in/ruqaiya-electricwala/",
  // Your portrait (shown framed on phones and tablets) and the full Tahoe
  // photo (the hero background on big screens). Both live in /public.
  photo: "/ruqaiya.jpg" as string | null,
  heroPhoto: "/tahoe.jpg",
};

export const hero = {
  // The heading, one entry per line, so the line breaks always fall in the
  // same places. The first two lines are bold, as in the mockup.
  headingBold: ["Hi, I’m Ruqaiya,", "a Full-Stack Developer"],
  headingRest: ["who turns ideas into", "interactive experiences,", "with and without AI."],
  subheading:
    "Former teacher turned developer. I swapped the blackboard for the keyboard, and now I yell at the screen instead of the students (kidding… only about the latter).",
};

export const about = {
  title: "From Teaching to Tech",
  paragraphs: [
    "From the classroom to the coding world, my journey has been driven by a passion for continuous learning, problem-solving, creativity, and innovation. As a former French educator in India, I spent years fostering a love for language and culture in my students. Now, I am channeling that same dedication and enthusiasm into building for the web.",
    "After relocating to the Bay Area, I made the leap into technology with independent study, followed by full-time training in LearningFuze’s Full-Stack Web Development Program. Teaching gave me patience, strong analytical skills, and the ability to break down complex ideas. I draw on those skills today when building web applications with TypeScript, React, Next.js, Node.js, and PostgreSQL. I also use AI tools in my development workflow to plan features, build and test them, and refine how they work.",
    "I’m looking for a full-time software engineering role where I can build useful tools, collaborate with a team, and keep growing as a developer.",
  ],
};

export type SkillGroup = { name: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    name: "Front-End",
    skills: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    name: "Back-End & Data",
    skills: ["Node.js", "Express", "PostgreSQL", "SQL", "REST APIs", "Firebase", "Supabase"],
  },
  {
    name: "Applied AI",
    skills: ["Google Gemini API", "Claude", "Cursor", "Codex", "ChatGPT Sites", "Muse"],
  },
  {
    name: "AI Practice",
    skills: [
      "Writing requirements for AI agents",
      "Setting review rules",
      "Testing AI output",
    ],
  },
  {
    name: "Security",
    skills: ["JWT", "Argon2", "Server-side secrets", "Firestore rules"],
  },
  {
    name: "Tools & Deployment",
    skills: ["Git", "GitHub", "Vercel", "Render", "Netlify", "Figma", "Lighthouse"],
  },
  {
    name: "Spoken Languages",
    skills: ["English", "Hindi", "Gujarati"],
  },
];

export const contact = {
  title: "Let’s build something together",
  text: "I’m open to full-time software engineering roles. If you’re hiring, or just want to talk about building for the web, I’d love to hear from you.",
};
