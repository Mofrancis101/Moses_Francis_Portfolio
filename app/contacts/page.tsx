import type { Metadata } from "next";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Briefcase,
  CodeXml,
  Download,
  GraduationCap,
  Handshake,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import CopyButton from "@/components/CopyButton";

export const metadata: Metadata = {
  title: "Contact | Moses Francis",
  description:
    "Get in touch with Moses Francis about internships, software developer roles, or web and mobile projects.",
};

const EMAIL = "mosesfrancis783@gmail.com";
const PHONE_DISPLAY = "+1 (701) 219-0674";
const PHONE_LINK = "+17012190674";
const GITHUB_USER = "mosesfrancis-source";

function GitHubIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.82 1.19 3.08 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

interface ContactMethod {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  icon: LucideIcon | typeof GitHubIcon;
  copy?: boolean;
  /** Span both columns on wider screens (for long values like the email). */
  wide?: boolean;
}

const contactMethods: ContactMethod[] = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail, copy: true, wide: true },
  { label: "Phone", value: PHONE_DISPLAY, href: `tel:${PHONE_LINK}`, icon: Phone, copy: true },
  {
    label: "GitHub",
    value: GITHUB_USER,
    href: `https://github.com/${GITHUB_USER}`,
    external: true,
    icon: GitHubIcon,
  },
  { label: "Location", value: "Fargo, North Dakota", icon: MapPin, wide: true },
];

const openTo = [
  {
    icon: GraduationCap,
    title: "Internships",
    text: "Software engineering and web development internships.",
  },
  {
    icon: Briefcase,
    title: "Developer roles",
    text: "Entry-level and part-time software developer positions.",
  },
  {
    icon: Handshake,
    title: "Client projects",
    text: "Websites and web or mobile applications for small businesses.",
  },
];

export default function Contact() {
  return (
    <main className="flex-1 bg-page text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20">
        {/* Introduction */}
        <header className="max-w-3xl">
          <p className="mb-3 font-semibold tracking-wider text-blue-600 uppercase">Get in touch</p>
          <h1 className="text-4xl font-bold sm:text-5xl">Contact Me</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            I am always happy to connect, whether you are a recruiter, a fellow developer, or a
            business owner with a project in mind. The best way to reach me is by email, and I
            typically respond within one to two business days.
          </p>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Contact methods */}
          <section aria-labelledby="reach-heading" className="lg:col-span-3">
            <h2 id="reach-heading" className="sr-only">
              Ways to reach me
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {contactMethods.map((method) => (
                <li key={method.label} className={method.wide ? "sm:col-span-2" : undefined}>
                  <ContactCard method={method} />
                </li>
              ))}
            </ul>

            {/* Primary call to action */}
            <div className="mt-8 overflow-hidden rounded-2xl bg-slate-900 p-8 text-white shadow-lg sm:p-10">
              <h2 className="text-2xl font-bold sm:text-3xl">Let&apos;s build something together.</h2>
              <p className="mt-3 max-w-xl leading-relaxed text-slate-300">
                Send me a message about an opportunity or a project idea, or download my resume to
                learn more about my experience.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-500 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Mail size={20} aria-hidden="true" />
                  Send an Email
                </a>
                <a
                  href="/Moses_Francis_Resume.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-slate-400 hover:bg-white/5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Download size={20} aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </div>
          </section>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-2">
            <section
              aria-labelledby="open-to-heading"
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <h2 id="open-to-heading" className="text-lg font-bold">
                I&apos;m open to
              </h2>
              <ul className="mt-5 space-y-5">
                {openTo.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold">{title}</p>
                      <p className="text-sm leading-relaxed text-slate-600">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="edu-heading"
              className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <h2 id="edu-heading" className="text-lg font-bold">
                Currently studying
              </h2>
              <div className="mt-5 flex items-center gap-4">
                <Image
                  src="/NDSUlogo.jpeg"
                  alt="North Dakota State University logo"
                  width={236}
                  height={147}
                  className="h-auto w-24 shrink-0 rounded-md"
                />
                <div>
                  <p className="font-semibold">North Dakota State University</p>
                  <p className="text-sm text-slate-600">B.S. in Computer Science</p>
                  <p className="text-sm text-slate-500">Expected December 2027</p>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-5 text-sm text-slate-600">
                <CodeXml size={16} className="text-blue-600" aria-hidden="true" />
                Full-stack web and mobile development
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}

function ContactCard({ method }: { method: ContactMethod }) {
  const { label, value, href, external, icon: Icon, copy } = method;

  return (
    <div className="group relative flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md has-focus-visible:ring-2 has-focus-visible:ring-blue-600">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100 transition group-hover:bg-blue-600 group-hover:text-white">
        <Icon size={22} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">{label}</p>
        {href ? (
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={external ? `${label}: ${value} (opens in a new tab)` : `${label}: ${value}`}
            // The ::after overlay makes the whole card clickable.
            className="block truncate font-semibold text-slate-900 transition after:absolute after:inset-0 after:rounded-2xl group-hover:text-blue-600 focus-visible:outline-none"
          >
            {value}
          </a>
        ) : (
          <p className="truncate font-semibold text-slate-900">{value}</p>
        )}
      </div>
      {copy && <CopyButton value={value} label={label.toLowerCase()} />}
      {external && <ArrowUpRight size={18} className="shrink-0 text-slate-400 transition group-hover:text-blue-600" aria-hidden="true" />}
    </div>
  );
}
