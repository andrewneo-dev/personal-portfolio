import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="page-column flex min-h-svh flex-col justify-center py-20">
      <p className="text-base text-faint">Error 404</p>
      <h1 className="mt-4 max-w-[14ch] text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
        This page does not exist.
      </h1>
      <p className="mt-6 max-w-[48ch] text-lg text-muted">
        The link may be old or mistyped. Everything on this site lives on the
        home page.
      </p>
      <div className="mt-10">
        <Link
          href="/"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-foreground"
        >
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
