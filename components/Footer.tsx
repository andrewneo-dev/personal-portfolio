import { footer, socialLinks } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="page-column flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
        <p>
          © {footer.year} {footer.note.replace("Designed & built by ", "")}
        </p>
        <ul className="flex gap-6">
          {socialLinks.map((link) => (
            <li key={link.platform}>
              <a
                href={link.href}
                target={link.platform === "mail" ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
