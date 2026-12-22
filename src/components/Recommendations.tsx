import Link from "next/link";
import { recommendations, type Recommendation } from "@/data/recommendations";
import { Section } from "./Section";

// Their initials in a mint circle, then their name and job title.
export function RecommenderByline({ rec }: { rec: Recommendation }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-[#1e2a5a]"
      >
        {rec.initials}
      </span>
      <span>
        <span className="block font-semibold">{rec.name}</span>
        <span className="block text-sm text-muted">{rec.title}</span>
      </span>
    </div>
  );
}

function RecommendationCard({ rec }: { rec: Recommendation }) {
  return (
    <figure className="flex flex-col rounded-2xl border border-border bg-surface p-6 md:p-8">
      {/* The highlight: one sentence from their recommendation, word for word */}
      <blockquote className="font-display text-base leading-snug font-medium md:text-[1.375rem]">
        <span aria-hidden className="mr-1 text-primary">
          “
        </span>
        {rec.highlight}
        <span aria-hidden className="text-primary">
          ”
        </span>
      </blockquote>

      <figcaption className="mt-6">
        <RecommenderByline rec={rec} />
      </figcaption>

      {/* The start of the full text, cut off after three lines */}
      <div className="mt-6 border-t border-border pt-5">
        <p className="line-clamp-3 leading-relaxed text-muted">{rec.paragraphs[0]}</p>
        <Link
          href={`/recommendations/${rec.slug}`}
          className="mt-3 inline-block font-semibold text-foreground hover:text-primary"
        >
          Read more →<span className="sr-only">: the full recommendation from {rec.name}</span>
        </Link>
      </div>
    </figure>
  );
}

export function Recommendations() {
  return (
    <Section id="recommendations" label="Recommendations" title="What people say">
      <div className="grid gap-6 md:grid-cols-2">
        {recommendations.map((rec) => (
          <RecommendationCard key={rec.slug} rec={rec} />
        ))}
      </div>
    </Section>
  );
}
