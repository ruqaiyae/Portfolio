// The full text of one recommendation. The [slug] folder name means the
// last part of the address (/recommendations/robert-gardner) is passed in.

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ExternalIcon } from "@/components/icons";
import { RecommenderByline } from "@/components/Recommendations";
import { getRecommendation, recommendations, recommendationsUrl } from "@/data/recommendations";

// Same as the project pages: each page loads on click instead of sharing
// one pre-fetched shell. They're pre-built and small, so it's still fast.
export const instant = false;

// Lists every recommendation address, so all the pages are built ahead of time.
export function generateStaticParams() {
  return recommendations.map((rec) => ({ slug: rec.slug }));
}

export async function generateMetadata(
  props: PageProps<"/recommendations/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const rec = getRecommendation(slug);
  if (!rec) return {};
  return {
    title: `Recommendation from ${rec.name} | Ruqaiya Electricwala`,
    description: rec.highlight,
  };
}

export default async function RecommendationPage(props: PageProps<"/recommendations/[slug]">) {
  const { slug } = await props.params;
  const rec = getRecommendation(slug);
  if (!rec) notFound(); // unknown address → the 404 page

  return (
    <article className="mx-auto w-full max-w-[760px] px-6 py-10 md:py-16">
      <Link
        href="/#recommendations"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-primary"
      >
        <ArrowLeftIcon className="size-4" /> Back to the home page
      </Link>

      <p className="mt-10 font-display text-sm font-bold tracking-[0.15em] text-primary uppercase">
        Recommendation
      </p>
      <h1 className="mt-2 text-[1.375rem] font-bold tracking-tight md:text-[2.75rem] md:leading-tight">
        <span aria-hidden className="text-primary">“</span>
        {rec.highlight}
        <span aria-hidden className="text-primary">”</span>
      </h1>

      <div className="mt-8">
        <RecommenderByline rec={rec} />
      </div>

      <div className="mt-8 space-y-5 border-t-2 border-ink pt-8 text-[15px] md:text-lg leading-[1.7] text-muted">
        {rec.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>

      <a
        href={recommendationsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-primary"
      >
        See it on LinkedIn <ExternalIcon className="size-4" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </article>
  );
}
