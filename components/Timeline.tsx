import { about, timeline, type TimelineKind } from "@/data/portfolio";

const kindLabel: Record<TimelineKind, string> = {
  work: "Work",
  education: "Education",
  leadership: "Leadership",
  "open-source": "Open source",
};

export default function Timeline() {
  return (
    <section id="about" className="border-t border-border py-20 sm:py-28">
      <div className="page-column grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Experience
          </h2>
          <div className="mt-6 space-y-4">
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="text-base leading-relaxed text-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <ol className="border-t border-border md:col-span-7 md:col-start-6">
          {timeline.map((entry) => (
            <li
              key={`${entry.title}-${entry.period}`}
              className="grid gap-x-8 gap-y-2 border-b border-border py-7 sm:grid-cols-[11.5rem_1fr]"
            >
              <div className="text-sm text-faint">
                <p className="whitespace-nowrap tabular-nums">{entry.period}</p>
                <p className="mt-0.5">{kindLabel[entry.kind]}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold leading-snug">
                  {entry.title}
                </h3>
                <p className="mt-0.5 text-base text-muted">
                  {entry.organization}
                </p>
                <ul className="mt-3 space-y-2">
                  {entry.highlights.map((highlight) => (
                    <li
                      key={highlight.slice(0, 32)}
                      className="text-base leading-relaxed text-muted"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
