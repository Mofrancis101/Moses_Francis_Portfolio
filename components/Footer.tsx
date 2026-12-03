import Link from "next/link";
import { FileText, Mail, MapPin } from "lucide-react";

import GitHubIcon from "@/components/GitHubIcon";
import { EMAIL, GITHUB_PROFILES, RESUME_PATH } from "@/lib/site";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/contacts", label: "Contact" },
];

// Cached so the static build can prerender it; the year refreshes on each rebuild.
async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-8 py-12 md:grid-cols-3">
        {/* Identity */}
        <div>
          <Link href="/" className="text-xl font-bold text-white">
            Moses Francis
          </Link>
          <p className="mt-1 text-sm text-slate-400">Software Developer</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Computer Science student at North Dakota State University building web and mobile
            applications.
          </p>
          <p className="mt-3 flex items-center gap-2 text-sm text-slate-400">
            <MapPin size={16} aria-hidden="true" />
            Fargo, North Dakota
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold tracking-wider text-white uppercase">Pages</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-blue-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h2 className="text-sm font-semibold tracking-wider text-white uppercase">Connect</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 transition hover:text-blue-400">
                <Mail size={18} aria-hidden="true" />
                {EMAIL}
              </a>
            </li>
            {GITHUB_PROFILES.map((profile) => (
              <li key={profile.url}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.label}: ${profile.username} (opens in a new tab)`}
                  className="group inline-flex items-center gap-2 transition hover:text-blue-400"
                >
                  <GitHubIcon size={18} />
                  <span>
                    {profile.label}
                    <span className="ml-1.5 text-slate-500 transition group-hover:text-blue-400/80">
                      {profile.username}
                    </span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View resume PDF (opens in a new tab)"
                className="inline-flex items-center gap-2 transition hover:text-blue-400"
              >
                <FileText size={18} aria-hidden="true" />
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <p className="mx-auto max-w-7xl px-8 py-5 text-center text-sm text-slate-500 md:text-left">
          © {year} Moses Francis. Built with Next.js and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
