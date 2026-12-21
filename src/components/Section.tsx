// Shared wrapper for every home-page section, so spacing and headings
// stay consistent: 40px of space on phones, 80px on larger screens.

import { FadeIn } from "./FadeIn";

type SectionProps = {
  id: string; // lets the navbar jump here, e.g. /#about
  label: string; // small teal label above the heading
  title: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ id, label, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-10 md:py-20 ${className}`}>
      <div className="mx-auto w-full max-w-[1200px] px-6">
        <FadeIn>
          <p className="text-sm font-semibold tracking-wider text-primary uppercase">{label}</p>
          <h2 id={`${id}-title`} className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            {title}
          </h2>
          <div className="mt-8 md:mt-10">{children}</div>
        </FadeIn>
      </div>
    </section>
  );
}
