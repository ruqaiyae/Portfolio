import Link from "next/link";
import type { Project } from "@/data/projects";
import { ArrowRightIcon } from "./icons";
import { CoverImage, ProjectLinks, Tags } from "./ProjectBits";

export function ProjectCard({ project }: { project: Project }) {
  const caseStudy = `/projects/${project.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-shadow hover:shadow-lg">
      <Link href={caseStudy} tabIndex={-1} aria-hidden>
        <CoverImage project={project} sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <Tags tags={project.tags} />
        <h3 className="mt-4 text-xl font-bold tracking-tight">
          <Link href={caseStudy} className="hover:text-primary">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{project.cardText}</p>
        <p className="mt-4 text-sm text-muted">{project.cardTech.join(" · ")}</p>

        {/* mt-auto pushes the buttons to the bottom, so cards line up */}
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <ProjectLinks project={project} />
          <Link
            href={caseStudy}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Case study <ArrowRightIcon className="size-4" />
            <span className="sr-only">: {project.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
