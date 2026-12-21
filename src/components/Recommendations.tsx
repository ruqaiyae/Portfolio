import { recommendations, recommendationsUrl } from "@/data/recommendations";
import { ExternalIcon } from "./icons";
import { RecommendationText } from "./RecommendationText";
import { Section } from "./Section";

export function Recommendations() {
  return (
    <Section id="recommendations" label="Recommendations" title="What people say" bare>
      <div className="space-y-6">
        {recommendations.map((rec) => (
          <figure key={rec.name} className="rounded-2xl border border-border bg-surface p-6 md:p-8">
            {/* The highlight: one sentence from their recommendation, word for word */}
            <blockquote className="text-lg leading-relaxed font-medium md:text-xl">
              <span aria-hidden className="mr-1 font-serif text-3xl leading-none text-brand">
                “
              </span>
              {rec.highlight}
            </blockquote>

            <figcaption className="mt-6 flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-sm font-bold text-primary"
              >
                {rec.initials}
              </span>
              <span>
                <span className="block font-semibold">{rec.name}</span>
                <span className="block text-sm text-muted">
                  {rec.title} · {rec.relationship}
                </span>
              </span>
            </figcaption>

            {/* The full text: the first two paragraphs, then "Read more" */}
            <RecommendationText paragraphs={rec.paragraphs} />
          </figure>
        ))}
      </div>

      <a
        href={recommendationsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
      >
        See them on LinkedIn <ExternalIcon className="size-4" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </Section>
  );
}
