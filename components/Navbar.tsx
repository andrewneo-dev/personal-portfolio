"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { hero, navLinks } from "@/data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="page-column flex h-16 items-center justify-between"
      >
        <a href="#top" className="text-base font-semibold tracking-tight">
          {hero.name}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href={hero.resumeCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent"
          >
            Download résumé
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-border md:hidden">
          <div className="page-column flex flex-col py-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a
              href={hero.resumeCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 text-base font-medium text-accent"
            >
              Download résumé
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
