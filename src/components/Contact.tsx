import { contact, site } from "@/data/site";
import { FadeIn } from "./FadeIn";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function Contact() {
  const outline =
    "inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 font-semibold transition-colors hover:border-primary hover:text-primary";

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-10 md:py-20">
      <FadeIn>
        <div className="mx-auto w-full max-w-[1200px] px-6">
          <div className="rounded-3xl border border-border bg-primary-soft px-6 py-12 text-center md:px-16 md:py-16">
            <p className="text-sm font-semibold tracking-wider text-primary uppercase">Contact</p>
            <h2 id="contact-title" className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              {contact.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-balance text-muted">
              {contact.text}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {/* mailto: opens the visitor's email app with your address filled in */}
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <MailIcon className="size-5" /> Email me
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={outline}>
                <LinkedInIcon className="size-5" /> LinkedIn
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className={outline}>
                <GitHubIcon className="size-5" /> GitHub
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>

            {/* Plain text too, for visitors without an email app set up */}
            <p className="mt-6 text-sm text-muted">
              Or write to <span className="font-medium text-foreground select-all">{site.email}</span>
            </p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
