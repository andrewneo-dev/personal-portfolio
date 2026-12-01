"use client";

import { motion, useReducedMotion } from "framer-motion";
import { hero, socialLinks } from "@/data/portfolio";
import SocialIcon from "@/components/SocialIcon";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] as const },
        };

  return (
    <section id="top" className="page-column pt-20 pb-20 sm:pt-28 sm:pb-28">
      <motion.h1
        {...rise(0)}
        className="max-w-[18ch] text-[clamp(2.5rem,7vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-balance"
      >
        {hero.headline}
      </motion.h1>

      <motion.div
        {...rise(0.12)}
        className="mt-12 grid gap-10 border-t border-border pt-8 md:grid-cols-12"
      >
        <div className="md:col-span-7">
          <p className="max-w-[58ch] text-lg leading-relaxed text-muted">
            {hero.summary}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={hero.primaryCta.href}
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-foreground"
            >
              See my work
            </a>
            <a
              href={hero.secondaryCta.href}
              className="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground"
            >
              Get in touch
            </a>
            <div className="ml-1 flex items-center gap-1">
              {socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.href}
                  target={link.platform === "mail" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="rounded-full p-2.5 text-muted transition-colors hover:bg-wash hover:text-foreground"
                >
                  <SocialIcon platform={link.platform} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <dl className="space-y-4 md:col-span-4 md:col-start-9">
          {hero.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-faint">{fact.label}</dt>
              <dd className="mt-0.5 text-base font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
