import { experience } from "@/data/experience";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where I’ve worked">
      {/* A timeline: dates on the left, the job on the right (stacked on phones) */}
      <ol>
        {experience.map((job) => (
          <li
            key={job.role}
            className="grid gap-2 border-b border-border py-7 first:pt-0 md:grid-cols-[180px_minmax(0,1fr)] md:gap-6"
          >
            <p className="text-muted">
              {job.dates} · {job.location}
            </p>
            <div>
              <h3 className="text-lg font-bold tracking-tight md:text-2xl">{job.role}</h3>
              <p className="mt-1 font-semibold">{job.organization}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted">
                {job.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 40)}>{bullet}</li>
                ))}
              </ul>
              {job.link && (
                <a
                  href={job.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 inline-block font-semibold text-foreground hover:text-primary"
                >
                  {job.link.label} ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
