import Image from "next/image";
import Link from "next/link";
import { hero, site } from "@/data/site";

// The photo in a circle with a soft teal glow behind it. Until a photo is
// added (see `photo` in src/data/site.ts), it shows your initials instead.
function ProfilePhoto() {
  return (
    <div className="relative mx-auto aspect-square w-56 sm:w-72 md:w-full md:max-w-sm">
      <div aria-hidden className="absolute -inset-6 rounded-full bg-brand/20 blur-3xl dark:bg-brand/10" />
      <div className="relative size-full overflow-hidden rounded-full border-4 border-surface bg-primary-soft shadow-xl">
        {site.photo ? (
          <Image
            src={site.photo}
            alt={`Portrait of ${site.name}`}
            fill
            priority
            sizes="(min-width: 768px) 384px, 288px"
            className="object-cover"
          />
        ) : (
          <span
            aria-hidden
            className="flex size-full items-center justify-center text-6xl font-bold text-primary md:text-7xl"
          >
            {site.initials}
          </span>
        )}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* A faint teal wash across the top of the page, as in the mockup */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-full bg-linear-to-b from-primary-soft to-transparent"
      />
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
        <div className="order-2 md:order-1">
          {/* Each line is its own block that never wraps, so the breaks stay
              exactly where you chose. The font shrinks on smaller screens so
              the longest line still fits. */}
          <h1
            id="hero-title"
            className="text-[clamp(1.35rem,7.4vw,2.25rem)] leading-tight tracking-tight sm:text-5xl md:text-[2.1rem] lg:text-[2.9rem] xl:text-[3.25rem]"
          >
            {hero.headingBold.map((line) => (
              <span key={line} className="block font-bold whitespace-nowrap">
                {line}{" "}
              </span>
            ))}
            {hero.headingRest.map((line) => (
              <span key={line} className="block whitespace-nowrap">
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{hero.subheading}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/#projects"
              className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover"
            >
              View my work
            </Link>
            <Link
              href="/#contact"
              className="rounded-lg border border-border bg-surface px-6 py-3 font-semibold shadow-sm transition-colors hover:border-primary hover:text-primary"
            >
              Get in touch
            </Link>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <ProfilePhoto />
        </div>
      </div>
    </section>
  );
}
