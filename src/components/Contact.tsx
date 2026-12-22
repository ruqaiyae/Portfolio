import { contact, site } from "@/data/site";
import { Section } from "./Section";

export function Contact() {
  const link = "font-semibold text-foreground transition-colors hover:text-primary";

  return (
    <Section id="contact" label="Contact" title={contact.title}>
      <p className="-mt-3 max-w-[600px] text-[15px] md:text-lg leading-relaxed text-muted md:-mt-5">{contact.text}</p>

      {/* Your email, big. mailto: opens the visitor's email app with it filled in.
          overflow-wrap lets it break on very narrow phones instead of overflowing. */}
      <a
        href={`mailto:${site.email}`}
        className="mt-7 inline-block border-b-[6px] border-brand font-display text-[clamp(1.1rem,5.2vw,3.75rem)] leading-tight font-bold tracking-[-0.04em] [overflow-wrap:anywhere] transition-colors hover:text-primary"
      >
        {/* <wbr> marks the spot after the @ where it may break if it has to */}
        {site.email.split("@")[0]}@<wbr />
        {site.email.split("@")[1]}
      </a>

      <div className="mt-10 flex flex-wrap gap-7">
        <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
          LinkedIn ↗<span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a href={site.github} target="_blank" rel="noopener noreferrer" className={link}>
          GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </Section>
  );
}
