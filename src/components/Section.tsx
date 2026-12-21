// Shared wrapper for every home-page section, so spacing and headings
// stay consistent.
//
// Two modes:
// - normal: the section sets its own page width and space above and below
// - bare: for sections inside the home page's two columns, where the
//   columns already set the width and the space between sections

import { FadeIn } from "./FadeIn";

type SectionProps = {
  id: string; // lets the navbar jump here, e.g. /#about
  label: string; // small teal label above the heading
  title: string;
  children: React.ReactNode;
  bare?: boolean;
};

export function Section({ id, label, title, children, bare = false }: SectionProps) {
  const content = (
    <FadeIn>
      <p className="text-sm font-semibold tracking-wider text-primary uppercase">{label}</p>
      <h2 id={`${id}-title`} className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </h2>
      <div className="mt-8 md:mt-10">{children}</div>
    </FadeIn>
  );

  if (bare) {
    // scroll-mt-8 leaves a little breathing room under the navbar
    // when a link like /#about jumps here
    return (
      <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-8">
        {content}
      </section>
    );
  }

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-10 md:py-20">
      <div className="mx-auto w-full max-w-[1200px] px-6">{content}</div>
    </section>
  );
}
