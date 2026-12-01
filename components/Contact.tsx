"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { contact } from "@/data/portfolio";
import FAQ from "@/components/FAQ";

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
  /** Honeypot — must stay empty; bots fill it in */
  company: string;
}

type SubmitStatus = "idle" | "sending" | "success" | "error";

const inputClasses =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-faint transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

export default function Contact() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    defaultValues: { name: "", email: "", message: "", company: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  });

  return (
    <section id="contact" className="border-t border-border py-20 sm:py-28">
      <div className="page-column">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Get in touch
          </h2>
          <p className="mt-6 max-w-[44ch] text-base leading-relaxed text-muted">
            {contact.blurb}
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="text-link mt-6 inline-block text-lg font-medium"
          >
            {contact.email}
          </a>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <form onSubmit={onSubmit} noValidate className="space-y-6">
            {/* Honeypot field — hidden from humans, catches naive bots */}
            <div
              className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
              aria-hidden="true"
            >
              <label>
                Company
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("company")}
                />
              </label>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className={inputClasses}
                  {...register("name", {
                    required: "Please tell me your name.",
                    minLength: {
                      value: 2,
                      message: "Name must be at least 2 characters.",
                    },
                    maxLength: {
                      value: 100,
                      message: "Name must be under 100 characters.",
                    },
                  })}
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-sm text-red-700">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={inputClasses}
                  {...register("email", {
                    required: "An email is required so I can reply.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                      message: "That doesn't look like a valid email.",
                    },
                  })}
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-sm text-red-700">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                placeholder="Tell me about the role or project"
                aria-invalid={Boolean(errors.message)}
                className={`${inputClasses} resize-y`}
                {...register("message", {
                  required: "A message is required.",
                  minLength: {
                    value: 20,
                    message: "Give me a little more detail (20+ characters).",
                  },
                  maxLength: {
                    value: 5000,
                    message: "Message must be under 5,000 characters.",
                  },
                })}
              />
              {errors.message && (
                <p role="alert" className="mt-1.5 text-sm text-red-700">
                  {errors.message.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-foreground disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                  </>
                )}
              </motion.button>

              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-1.5 text-sm text-emerald-700"
                  role="status"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Message sent. I&apos;ll reply within a couple of days.
                </motion.p>
              )}

              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-1.5 text-sm text-red-700"
                  role="alert"
                >
                  <TriangleAlert className="h-4 w-4" />
                  The message did not send. Email me directly instead.
                </motion.p>
              )}
            </div>
          </form>
        </div>
      </div>

      <FAQ />
      </div>
    </section>
  );
}
