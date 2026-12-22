import { about } from "@/data/site";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" label="About" title={about.title}>
      {/* Two columns of text on wider screens, filled top to bottom */}
      <div className="gap-10 text-lg leading-[1.7] text-muted md:columns-2">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mb-[18px] last:mb-0">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
