// One template for every project page. The [slug] folder name means the
// last part of the address (/projects/globegenius) is passed in as `slug`.

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { CoverImage, ProjectLinks, Tags } from "@/components/ProjectBits";
import { getNeighbors, getProject, projects } from "@/data/projects";

// The whole page depends on which project it is, so instead of sharing one
// pre-fetched "shell" across all project links, each page loads on click.
// The pages are pre-built and small, so this is still fast.
export const instant = false;

// Lists every project address, so all the pages are built ahead of time.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// The browser-tab title and link-preview text for each project page.
export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} | Ruqaiya Electricwala`,
    description: project.tagline,
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound(); // unknown address → the 404 page

  const { previous, next } = getNeighbors(slug);
  const gallery = project.images.slice(1);

  // The info row under the cover image. Dates are skipped when unknown.
  const facts = [
    { label: "Context", value: project.context },
    ...(project.dates ? [{ label: "Dates", value: project.dates }] : []),
    { label: "Tech", value: project.tech.join(" · ") },
  ];

  return (
    <article className="mx-auto w-full max-w-[1000px] px-6 py-10 md:py-16">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary"
      >
        <ArrowLeftIcon className="size-4" /> All projects
      </Link>

      <header className="mt-8">
        <Tags tags={project.tags} />
        <h1 className="mt-4 text-[1.625rem] font-bold tracking-tight md:text-5xl">{project.title}</h1>
        <p className="mt-4 text-[15px] leading-relaxed text-balance md:text-lg text-muted">{project.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <ProjectLinks project={project} />
        </div>
      </header>

      <div className="mt-10 overflow-hidden rounded-2xl border border-border shadow-lg">
        <CoverImage project={project} sizes="(min-width: 1000px) 950px, 100vw" priority />
      </div>

      <dl className="mt-10 grid gap-6 border-y border-border py-8 sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-sm font-semibold text-foreground">{fact.label}</dt>
            <dd className="mt-1 leading-relaxed text-muted">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {/* Two columns when there are extra screenshots: text left, gallery right */}
      <div className={`mt-12 grid gap-12 ${gallery.length ? "md:grid-cols-[1.3fr_1fr]" : ""}`}>
        <div className="max-w-2xl space-y-10">
          {project.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-bold tracking-tight md:text-2xl">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-4 leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-primary">
                  {section.bullets.map((bullet) => (
                    <li key={bullet.slice(0, 40)}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {gallery.length > 0 && (
          <aside aria-label="Gallery" className="space-y-4">
            <h2 className="text-lg font-bold tracking-tight md:text-2xl">Gallery</h2>
            {gallery.map((src, i) => (
              <div
                key={src}
                className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border"
              >
                <Image
                  src={src}
                  alt={`${project.title} screenshot ${i + 2}`}
                  fill
                  sizes="(min-width: 768px) 400px, 100vw"
                  className="object-cover object-top dark:brightness-90"
                />
              </div>
            ))}
          </aside>
        )}
      </div>

      <nav
        aria-label="More projects"
        className="mt-16 flex items-center justify-between gap-4 border-t border-border pt-8"
      >
        <Link
          href={`/projects/${previous.slug}`}
          className="group inline-flex items-center gap-3 font-semibold hover:text-primary"
        >
          <ArrowLeftIcon className="size-5 transition-transform group-hover:-translate-x-1" />
          <span>
            <span className="block text-xs font-medium text-muted">Previous project</span>
            {previous.title}
          </span>
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          className="group inline-flex items-center gap-3 text-right font-semibold hover:text-primary"
        >
          <span>
            <span className="block text-xs font-medium text-muted">Next project</span>
            {next.title}
          </span>
          <ArrowRightIcon className="size-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </nav>
    </article>
  );
}
