import { experience } from "@/data/experience";
import { ExternalIcon } from "./icons";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where I’ve worked" bare>
      {/* An ordered list with a thin line down the left; each job gets a dot */}
      <ol className="relative max-w-3xl space-y-12 border-l-2 border-border pl-8">
        {experience.map((job) => (
          <li key={job.role} className="relative">
            <span
              aria-hidden
              className="absolute top-1.5 -left-[41px] size-4 rounded-full border-4 border-background bg-brand"
            />
            <h3 className="text-xl font-bold tracking-tight">{job.role}</h3>
            <p className="mt-1 font-medium text-foreground">{job.organization}</p>
            <p className="mt-1 text-sm text-muted">
              {job.dates} · {job.location}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-brand">
              {job.bullets.map((bullet) => (
                <li key={bullet.slice(0, 40)}>{bullet}</li>
              ))}
            </ul>
            {job.link && (
              <a
                href={job.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
              >
                {job.link.label} <ExternalIcon className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
