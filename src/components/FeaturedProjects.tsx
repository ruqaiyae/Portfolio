import Link from "next/link";
import { featuredProjects } from "@/data/projects";
import { ArrowRightIcon } from "./icons";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";

export function FeaturedProjects() {
  return (
    <Section id="projects" label="Work" title="Featured Projects" bare>
      {/* 1 column on phones, 2 on tablets, then 1 again in the narrow right column on big screens */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-6 py-3 font-semibold shadow-sm transition-colors hover:border-primary hover:text-primary"
        >
          View all projects <ArrowRightIcon className="size-4" />
        </Link>
      </div>
    </Section>
  );
}
