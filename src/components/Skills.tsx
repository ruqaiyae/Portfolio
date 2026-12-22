import { skillGroups } from "@/data/site";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" label="Skills" title="What I work with">
      {/* Plain-text groups that flow into as many columns as fit */}
      <dl className="grid gap-7 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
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
