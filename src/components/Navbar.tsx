"use client";
// A client component because the phone menu opens and closes.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { CloseIcon, MenuIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";

// "/#about" means: go to the home page, then scroll to the section with id="about".
const links = [
  { label: "Work", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const pathname = usePathname(); // the current page, e.g. "/" or "/projects"

  // Phone menu links. On the home page, closing the menu changes the page
  // height at the same moment the browser would scroll, which cancels the
  // scroll. So: close the menu first, then scroll once it has disappeared.
  function handleMenuLink(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    setOpen(false);
    if (pathname !== "/") return; // on other pages, the normal link works
    event.preventDefault();
    const id = href.split("#")[1];
    // setTimeout waits until the menu has closed. scrollIntoView then follows
    // the CSS in globals.css: smooth, unless the visitor prefers less motion.
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView();
      history.pushState(null, "", href); // keep the address bar in sync
    }, 0);
  }

  // Your name always goes to the very top of the home page.
  const goingHome = useRef(false);

  function handleNameClick(event: React.MouseEvent<HTMLAnchorElement>) {
    setOpen(false);
    if (pathname === "/") {
      // Already home: scroll up and clear any #section from the address.
      event.preventDefault();
      window.scrollTo({ top: 0 });
      history.pushState(null, "", "/");
    } else {
      goingHome.current = true; // finish the job once the home page has loaded
    }
  }

  // Runs whenever the page changes. If we just came home via your name,
  // make sure we land at the top.
  useEffect(() => {
    if (pathname === "/" && goingHome.current) {
      goingHome.current = false;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-6"
        onKeyDown={(e) => e.key === "Escape" && close()}
      >
        <Link href="/" onClick={handleNameClick} className="text-lg font-semibold tracking-tight">
          {site.name}
        </Link>

        {/* Desktop links: hidden on small screens (below 768px) */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="rounded-full bg-primary-soft px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Contact
          </Link>
          <ThemeToggle />
        </div>

        {/* Phone controls: theme toggle and the ☰ button */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="rounded-full p-2 text-muted hover:bg-surface-muted hover:text-foreground"
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </nav>

      {/* The phone menu, shown only when open */}
      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background md:hidden">
          <ul className="mx-auto flex max-w-[1200px] flex-col px-6 py-4">
            {[...links, { label: "Contact", href: "/#contact" }].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={(event) => handleMenuLink(event, link.href)}
                  className="block py-3 text-base font-medium text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
