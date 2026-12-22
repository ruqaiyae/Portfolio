import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";

// Shown for any address that doesn't exist, like /projects/abc.
export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-6 py-24 text-center md:py-32">
      <p className="text-7xl font-bold tracking-tight text-primary md:text-8xl">404</p>
      <h1 className="mt-6 text-3xl font-bold tracking-tight md:text-4xl">Page not found</h1>
      <p className="mt-4 text-lg text-muted">Looks like this page is absent today.</p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
      >
        <ArrowLeftIcon className="size-4" /> Back to home
      </Link>
    </div>
  );
}
