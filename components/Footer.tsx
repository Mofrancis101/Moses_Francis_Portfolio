import Link from "next/link";
import { FileText, Mail, MapPin } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/contacts", label: "Contact" },
];

const EMAIL = "mosesfrancis783@gmail.com";
const GITHUB_URL = "https://github.com/mosesfrancis-source";

function GitHubIcon({ size = 18 }: { size?: number }) {
  // Lucide no longer ships brand icons, so the GitHub mark is inlined.
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.82 1.19 3.08 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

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
            <li>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="inline-flex items-center gap-2 transition hover:text-blue-400"
              >
                <GitHubIcon />
                mosesfrancis-source
              </a>
            </li>
            <li>
              <a
                href="/Moses_Francis_Resume.pdf"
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
