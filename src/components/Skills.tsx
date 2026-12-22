import { skillGroups } from "@/data/site";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" label="Skills" title="What I work with">
      {/* Plain-text groups: 3 columns × 2 rows on big screens, 2 on tablets, 1 on phones */}
      <dl className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.name}>
            <dt className="text-[15px] font-semibold">{group.name}</dt>
            <dd className="mt-2.5 leading-[1.7] text-muted">{group.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
