import type { Metadata } from "next";
import { GitHubIcon } from "@/components/icons";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "All Projects | Ruqaiya Electricwala",
  description:
    "Things I’ve built, from bootcamp projects to apps for real users, with and without AI.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 py-10 md:py-16">
      <h1 className="text-[1.625rem] font-bold tracking-tight md:text-5xl">All Projects</h1>
      <p className="mt-4 text-[15px] leading-relaxed text-balance md:text-lg text-muted">
        Things I’ve built, from bootcamp projects to apps for real users, with and without AI.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-6 py-3 font-semibold shadow-sm transition-colors hover:border-primary hover:text-primary"
        >
          <GitHubIcon className="size-5" /> More on GitHub
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
