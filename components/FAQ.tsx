import { faqs } from "@/data/portfolio";

const sentenceCase = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);

export default function FAQ() {
  return (
    <div className="mt-20">
      <h3 className="text-xl font-semibold tracking-tight">Common questions</h3>
      <div className="mt-4 border-t border-border">
        {faqs.map((faq) => (
          <details key={faq.question} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium marker:hidden hover:text-accent">
              {sentenceCase(faq.question)}
              <span
                aria-hidden="true"
                className="text-2xl font-normal leading-none text-faint transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-[68ch] pb-6 text-base leading-relaxed text-muted">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
