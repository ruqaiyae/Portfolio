import { skillGroups } from "@/data/site";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" label="Skills" title="What I work with" bare>
      {/* A description list: each group name (dt) followed by its skills (dd) */}
      <dl className="divide-y divide-border rounded-2xl border border-border bg-surface">
        {skillGroups.map((group) => (
          <div
            key={group.name}
            className="grid gap-2 px-5 py-3 md:grid-cols-[170px_1fr] md:items-center md:gap-6 md:px-6 lg:grid-cols-1 lg:gap-2 lg:px-5"
          >
            <dt className="text-sm font-semibold">{group.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs text-muted"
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
