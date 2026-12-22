// Recommendations from LinkedIn, copied word for word.
// `highlight` is one sentence taken exactly from the text, shown large on the card.
// `paragraphs` is the full recommendation. The home-page card shows the start
// of the first one; "Read more" opens the whole text at /recommendations/<slug>.

export type Recommendation = {
  slug: string; // the end of the page address: /recommendations/<slug>
  name: string;
  initials: string;
  title: string; // their job title
  relationship: string; // how they know you
  highlight: string;
  paragraphs: string[];
};

export const recommendations: Recommendation[] = [
  {
    slug: "robert-gardner",
    name: "Robert Gardner, Ph.D.",
    initials: "RG",
    title: "Software Engineer and Instructor, Retired",
    relationship: "My instructor at LearningFuze",
    highlight:
      "As a former Director of Engineering at Google, I can say with confidence that Ruqaiya will be an asset to any team she joins.",
    paragraphs: [
      "I taught Ruqaiya at LearningFuze, where she learned full stack development with React, Node, Express, and PostgreSQL, using TypeScript. This was an intense course that required Ruqaiya to write a full stack application that she designed, architected, and implemented on her own.",
      "At LearningFuze, Ruqaiya was an excellent student, in the top few percent of my all-time students. She was very thorough in her learning and got things done. Ruqaiya picked up software development quickly, got her work done quickly, and wrote excellent, solid, idiomatic code. For her full stack project, Ruqaiya designed and wrote a site where families can share memories, photos, and videos. Her implementation is thorough and well written, with careful attention to detail. Ruqaiya learned, on her own, several technologies for this, such as file and video uploads, the Tailwind CSS library, animation using motion, and toast messages using react-toastify. Her database is extensive and expertly crafted, while the site’s presentation is stunning and full-featured.",
      "Ruqaiya has a superb sense of how the computer works, how to write complex code in a solid and clean manner, and how to design and organize the code to make it easy to work with. Ruqaiya also has a good grasp of basic data structures and complexity analysis and how to use them to solve common software problems. Her code is clean and carefully handles errors, while remaining easy to read and maintain.",
      "Ruqaiya has a strong work ethic and is dedicated to getting work done, and done well. She has put in numerous hours studying, learning, researching, and improving her work, constantly asking for feedback on how to improve. Ruqaiya knows when to ask questions and how to understand and make use of the answers to those questions.",
      "As a former Director of Engineering at Google, I can say with confidence that Ruqaiya will be an asset to any team she joins. I am also confident she will have an outstanding career in software development.",
    ],
  },
  {
    slug: "annalicia-anaya-burwell",
    name: "Annalicia Anaya-Burwell",
    initials: "AA",
    title: "Business Operations, Teamshares",
    relationship: "My mentor at LearningFuze",
    highlight:
      "From day one, she stood out for her strong technical skills and her ability to quickly grasp complex concepts.",
    paragraphs: [
      "I had the pleasure of working with Ruqaiya during her time in the LearningFuze Web Development Program, and I can confidently say she is an outstanding candidate for any development team. From day one, she stood out for her strong technical skills and her ability to quickly grasp complex concepts. What truly sets her apart is the way she actively deepens her understanding by asking thoughtful, strategic questions that reflect both curiosity and critical thinking.",
      "Ruqaiya consistently went above and beyond throughout the program, seizing every opportunity to challenge herself and grow as a developer. She approaches learning with intention and determination, and it was clear she was committed to getting the most out of her time in the program.",
      "Beyond her technical ability, she brings a kind, joyful energy that makes her a delight to work with and support. Her background as an educator clearly shines through in her communication and collaborative skills. I am confident that her unique combination of teaching experience and development expertise makes her a valuable asset to any organization. I can’t wait to see what she accomplishes next.",
    ],
  },
];

// Where visitors can see the originals
export const recommendationsUrl =
  "https://www.linkedin.com/in/ruqaiya-electricwala/details/recommendations/";

export function getRecommendation(slug: string) {
  return recommendations.find((rec) => rec.slug === slug);
}
