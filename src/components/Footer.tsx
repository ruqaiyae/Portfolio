import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "./icons";

// "use cache" stores this result when the site is built, so the year is
// read once per build instead of on every visit.
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();

  return (
    <footer className="mt-10 border-t border-border">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-6 py-8">
        <p className="text-sm text-muted">
          © {year} {site.name}
        </p>
        <div className="-mr-3 flex items-center gap-1">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in a new tab)"
            className="flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:text-foreground"
          >
            <GitHubIcon className="size-5" />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
            className="flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:text-foreground"
          >
            <LinkedInIcon className="size-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
