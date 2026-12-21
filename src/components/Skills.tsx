import { skillGroups } from "@/data/site";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" label="Skills" title="What I work with">
      {/* A description list: each group name (dt) followed by its skills (dd) */}
      <dl className="divide-y divide-border rounded-2xl border border-border bg-surface">
        {skillGroups.map((group) => (
          <div
            key={group.name}
            className="grid gap-3 p-5 md:grid-cols-[200px_1fr] md:items-center md:gap-6 md:px-8"
          >
            <dt className="font-semibold">{group.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-background px-3 py-1 text-sm text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
