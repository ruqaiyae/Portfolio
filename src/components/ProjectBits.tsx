// Small pieces shared by the project cards and the project pages:
// tags, the cover image and the external link buttons.

import Image from "next/image";
import type { Project, ProjectTag } from "@/data/projects";
import { ExternalIcon, GitHubIcon } from "./icons";

const tagStyles: Record<ProjectTag, string> = {
  "Applied AI": "bg-accent-soft text-accent-strong",
  "Full-Stack": "bg-primary-soft text-primary",
  "Front-End": "bg-primary-soft text-primary",
  "Built with AI": "bg-surface-muted text-muted",
};

export function Tags({ tags }: { tags: ProjectTag[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Project type">
      {tags.map((tag) => (
        <li
          key={tag}
          className={`rounded-full px-3 py-1 text-xs font-semibold ${tagStyles[tag]}`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

// The first screenshot, or a soft teal panel with the project name if
// no screenshot has been added yet.
export function CoverImage({
  project,
  sizes,
  priority = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
}) {
  const src = project.images[0];
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-primary-soft">
      {src ? (
        <Image
          src={src}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top dark:brightness-90"
        />
      ) : (
        <div
          aria-hidden
          className="flex size-full items-center justify-center text-2xl font-bold text-primary/70"
        >
          {project.title}
        </div>
      )}
    </div>
  );
}

// "Live demo" and "GitHub" buttons. Both open in a new tab, since they
// leave your site.
export function ProjectLinks({ project }: { project: Project }) {
  const { live, github } = project.links;
  const button =
    "inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold transition-colors hover:border-primary hover:text-primary";
  return (
    <>
      {live && (
        <a href={live} target="_blank" rel="noopener noreferrer" className={button}>
          Live demo <ExternalIcon className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer" className={button}>
          <GitHubIcon className="size-4" /> GitHub
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </>
  );
}
