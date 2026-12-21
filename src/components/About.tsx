import { about } from "@/data/site";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" label="About" title={about.title} bare>
      {/* max-w-3xl keeps lines to a comfortable reading length */}
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
