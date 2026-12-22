// Shared wrapper for every home-page section, so spacing and headings
// stay consistent: a thick navy line, a small teal label, then the heading.

import { FadeIn } from "./FadeIn";

type SectionProps = {
  id: string; // lets the navbar jump here, e.g. /#about
  label: string; // small teal label above the heading
  title: string;
  children: React.ReactNode;
};

export function Section({ id, label, title, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-10 md:py-14">
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <FadeIn>
          <div aria-hidden className="mb-10 h-0.5 bg-ink md:mb-14" />
          <p className="font-display text-xs font-bold tracking-[0.15em] md:text-sm text-primary uppercase">
            {label}
          </p>
          <h2
            id={`${id}-title`}
            className="mt-1.5 text-[1.625rem] font-bold tracking-tight md:text-[2.75rem] md:leading-tight"
          >
            {title}
          </h2>
          <div className="mt-8 md:mt-10">{children}</div>
        </FadeIn>
      </div>
    </section>
  );
}
