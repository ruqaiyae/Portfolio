import { about } from "@/data/site";
import { Section } from "./Section";

// On wider screens the text sits in two columns, and the right column
// starts at "LearningFuze’s…" in the middle of the second paragraph.
// Change this if you change the About text.
const RIGHT_COLUMN_STARTS_AT = "LearningFuze’s";

export function About() {
  const [first, second, ...rest] = about.paragraphs;
  const cut = second.indexOf(RIGHT_COLUMN_STARTS_AT);
  const text = "text-[15px] md:text-lg leading-[1.7] text-muted";

  return (
    <Section id="about" label="About" title={about.title}>
      {/* Phones: one column, whole paragraphs */}
      <div className={`space-y-[18px] md:hidden ${text}`}>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>

      {/* Wider screens: the second paragraph flows from the bottom of the
          left column to the top of the right one */}
      <div className={`hidden gap-10 md:grid md:grid-cols-2 ${text}`}>
        <div className="space-y-[18px]">
          <p>{first}</p>
          <p>{cut > 0 ? second.slice(0, cut) : second}</p>
        </div>
        <div className="space-y-[18px]">
          {cut > 0 && <p>{second.slice(cut)}</p>}
          {rest.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
