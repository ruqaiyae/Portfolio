import Image from "next/image";
import Link from "next/link";
import { hero, site } from "@/data/site";

/*
  Two looks, switched at 1280px (`xl:`):

  - Phones, tablets and small laptops: white background, your portrait in a
    navy frame with a mint offset shadow.
  - Big screens: the full Tahoe photo fills the hero (and sits behind the
    navbar), with the text in white over a navy fade on the left.
*/

// The framed portrait, shown below 1280px.
function FramedPhoto() {
  if (!site.photo) return null;
  return (
    <div className="mx-auto w-full max-w-[300px] md:w-60 lg:w-72 xl:hidden">
      <Image
        src={site.photo}
        alt={`Photo of ${site.name}, smiling in the snow with pine trees behind her`}
        width={791}
        height={751}
        priority
        sizes="300px"
        className="aspect-[4/5] w-full rounded-[20px] border-2 border-ink object-cover object-[50%_20%] shadow-[12px_12px_0_var(--brand)]"
      />
    </div>
  );
}

// The Tahoe photo behind the whole hero, shown from 1280px.
//
// The photo is drawn at a fixed size (2310 × 1733) and lined up with the
// right edge of the page content, so you stay to the right of the text on
// any wide screen. Past the photo's left edge, the section's navy shows.
function BackgroundPhoto() {
  // The page content is 1200px wide and centered, so its right edge is at
  // 50% + 600px (or the screen edge, if the screen is narrower).
  const left = "calc(min(50% + 600px, 100%) - 1260px)";
  return (
    <div aria-hidden className="absolute inset-0 -z-10 hidden xl:block">
      <div className="absolute top-[-400px] h-[1733px] w-[2310px]" style={{ left }}>
        <Image src={site.heroPhoto} alt="" fill priority sizes="2310px" className="object-cover" />
        {/* The navy fade that keeps the text readable, clearing before it reaches you.
            It starts as solid navy at the photo's left edge, so on very wide
            screens the photo blends into the navy beside it with no visible edge. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#121a3c_0px,rgba(18,26,60,0.9)_160px,rgba(18,26,60,0.78)_528px,rgba(18,26,60,0.2)_765px,rgba(18,26,60,0)_924px)]" />
      </div>
    </div>
  );
}

// On phones the headline wraps naturally, but this phrase always stays on
// one line. The headline's phone size (8.8vw − 4px, at most 30px) is
// worked out so the phrase fits the screen width on any phone.
const KEEP_TOGETHER = "interactive experiences,";

function KeepTogether({ line }: { line: string }) {
  const at = line.indexOf(KEEP_TOGETHER);
  if (at < 0) return <>{line}</>;
  return (
    <>
      {line.slice(0, at)}
      <span className="whitespace-nowrap">{KEEP_TOGETHER}</span>
      {line.slice(at + KEEP_TOGETHER.length)}
    </>
  );
}

export function Hero() {
  return (
    // xl:-mt-16 pulls the hero up behind the 64px navbar, so the photo
    // starts at the very top of the page.
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden xl:-mt-16 xl:bg-[#121a3c]"
    >
      <BackgroundPhoto />
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-6 py-14 md:grid-cols-[minmax(0,1fr)_auto] md:py-20 xl:grid-cols-1 xl:pt-[180px] xl:pb-[170px]">
        <div>
          {/* From 768px, where your photo sits beside the text, each line is
              its own block that never wraps, so the breaks stay exactly where
              you chose. On phones, where the photo is below, the headline
              wraps naturally like normal text. */}
          <h1
            id="hero-title"
            className="text-[clamp(1.25rem,calc(8.8vw-4px),1.875rem)] leading-[1.15] font-medium tracking-tight sm:text-[2.25rem] md:leading-[1.1] md:text-[2.1rem] lg:text-[2.9rem] xl:text-[3.75rem] xl:text-white"
          >
            <span className="font-bold md:block md:whitespace-nowrap">{hero.headingBold[0]} </span>
            {/* "a Full-Stack Developer" always stays together on one line */}
            <span className="font-bold whitespace-nowrap md:block">
              a{" "}
              <span className="highlight whitespace-nowrap xl:rounded-lg xl:bg-brand xl:bg-none xl:px-2.5 xl:text-[#1e2a5a]">
                {site.role}
              </span>
            </span>{" "}
            {/* ↑ this space sits outside the group, so the line can break after it */}
            {hero.headingRest.map((line) => (
              <span key={line} className="md:block md:whitespace-nowrap">
                <KeepTogether line={line} />{" "}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[640px] text-base md:mt-7 leading-relaxed text-muted md:text-[1.1875rem] xl:text-[#dce3f3]">
            {hero.subheading}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#projects"
              className="inline-flex min-h-12 items-center rounded-[10px] bg-foreground px-6 py-3 font-semibold md:py-3.5 text-background transition-colors hover:bg-primary xl:bg-brand xl:text-[#1e2a5a] xl:hover:bg-white"
            >
              See my work
            </Link>
            <Link
              href="/#contact"
              className="inline-flex min-h-12 items-center rounded-[10px] border-2 border-foreground px-6 py-2.5 font-semibold md:py-3 transition-colors hover:border-primary hover:text-primary xl:border-white xl:text-white xl:hover:border-brand xl:hover:text-brand"
            >
              Get in touch
            </Link>
          </div>
        </div>
        <FramedPhoto />
      </div>
    </section>
  );
}
