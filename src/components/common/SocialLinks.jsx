import { Github, Linkedin, Mail } from "lucide-react";
import { mailtoHref } from "../../data/profile";
import { useProfile } from "../../lib/portfolioData";

const itemClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg border px-3 text-sm transition-colors";

export default function SocialLinks({ tone = "light", showLabels = false, showMissing = false }) {
  const { profile } = useProfile();
  const { github, linkedin, email } = profile.social;
  const catalog = [
    { href: github, label: "GitHub", icon: Github },
    { href: linkedin, label: "LinkedIn", icon: Linkedin },
    { href: email ? mailtoHref(email) : "", label: "Email", icon: Mail, external: false },
  ];
  const links = catalog.filter((link) => link.href);
  const missing = showMissing ? catalog.filter((link) => !link.href) : [];

  if (links.length === 0 && missing.length === 0) return null;

  const toneClass =
    tone === "dark"
      ? "border-white/15 bg-white/5 text-white hover:border-white hover:text-white"
      : "border-line bg-card text-ink hover:border-accent hover:text-accent";

  return (
    <ul className="flex flex-wrap gap-3">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <li key={link.label}>
            <a
              href={link.href}
              className={`${itemClass} ${toneClass}`}
              {...(link.external === false
                ? {}
                : { target: "_blank", rel: "noreferrer noopener" })}
              aria-label={link.label}
            >
              <Icon size={18} aria-hidden="true" />
              {showLabels ? link.label : <span className="sr-only">{link.label}</span>}
            </a>
          </li>
        );
      })}
      {missing.map((link) => {
        const Icon = link.icon;
        return (
          <li key={link.label}>
            <span className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-dashed border-line px-3 text-sm text-muted">
              <Icon size={18} aria-hidden="true" />
              {showLabels ? `${link.label} coming soon` : link.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
