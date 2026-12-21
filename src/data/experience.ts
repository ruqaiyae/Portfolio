// The Experience timeline, newest first.

export type Job = {
  role: string;
  organization: string;
  dates: string;
  location: string;
  bullets: string[];
  link?: { label: string; href: string };
};

export const experience: Job[] = [
  {
    role: "Software Engineer",
    organization: "FAB – Find a Bohra",
    dates: "May – Jul 2025",
    location: "Remote",
    bullets: [
      "Built the public website for Find a Bohra, an invite-only matrimonial app for the Dawoodi Bohra community, with Next.js, TypeScript and Tailwind CSS, from Figma designs.",
      "Worked with the design and marketing teams to get the site ready before the app’s App Store launch.",
      "Built the invite-request flow with Google Forms and Sheets, plus the privacy policy and terms pages.",
      "Reached Lighthouse scores of 97+ for performance and 100 for accessibility.",
    ],
    link: { label: "View live site", href: "https://www.findabohra.com" },
  },
  {
    role: "French Educator",
    organization:
      "The Orbis School, C.P. Goenka International School and private students",
    dates: "2017 – 2023",
    location: "Pune, India",
    bullets: [
      "Taught French for six years to school students and working professionals, breaking complex material into clear steps for learners at different levels.",
      "As Joint Secretary of the Executive Parent Teacher Association (2020–21), ran meetings, kept the minutes, and brought parent and teacher feedback to the committee.",
      "Led student groups in the EUMIND program, a virtual exchange with schools in Europe (2020–22).",
    ],
  },
];
