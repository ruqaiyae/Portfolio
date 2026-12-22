import Image from "next/image";
import Link from "next/link";
import { featuredProjects, type Project } from "@/data/projects";
import { Section } from "./Section";

// One project: screenshot on the left, text on the right (stacked on
// phones), in a navy-outlined card with a solid offset shadow.
function ProjectRow({ project }: { project: Project }) {
  const caseStudy = `/projects/${project.slug}`;
  const cover = project.images[0];
  const { live, github } = project.links;
  const link = "font-semibold text-foreground transition-colors hover:text-primary";

  return (
    <article className="grid items-center gap-6 rounded-[18px] border-2 border-ink bg-surface p-5 shadow-[8px_8px_0_var(--ink)] md:grid-cols-2 md:gap-9 md:p-6">
      <Link href={caseStudy} tabIndex={-1} aria-hidden className="block">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border border-border bg-primary-soft">
          {cover && (
            <Image
              src={cover}
              alt=""
              fill
              sizes="(min-width: 768px) 540px, 100vw"
              className="object-cover object-top dark:brightness-90"
            />
          )}
        </div>
      </Link>

      <div className="min-w-0">
        <p className="text-[13px] font-semibold tracking-wider text-muted uppercase">
          {project.tags.join(" · ")}
        </p>
        <h3 className="mt-2 text-[1.375rem] font-bold tracking-tight md:text-[2rem]">
          <Link href={caseStudy} className="hover:text-primary">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-base md:text-[17px] leading-relaxed text-muted">{project.cardText}</p>
        <p className="mt-4 text-sm text-muted">{project.cardTech.join(" · ")}</p>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          <Link href={caseStudy} className={link}>
            Read the case study →<span className="sr-only">: {project.title}</span>
          </Link>
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className={link}>
              Live demo ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className={link}>
              GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function FeaturedProjects() {
  return (
    <Section id="projects" label="Projects" title="Things I’ve built">
      <div className="flex flex-col gap-8">
        {featuredProjects.map((project) => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </div>
      <p className="mt-8 text-right">
        <Link href="/projects" className="font-semibold text-foreground hover:text-primary">
          View more projects →
        </Link>
      </p>
    </Section>
  );
}
