import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-8 py-5">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/" className="text-2xl font-bold">
            Moses Francis
          </Link>
          <p className="text-sm text-slate-400">Software Developer</p>
        </div>

        <div className="flex flex-wrap gap-6">
          <Link href="/" className="hover:text-blue-400">
            Home
          </Link>

          <Link href="/about" className="hover:text-blue-400">
            About
          </Link>

          <Link href="/resume" className="hover:text-blue-400">
            Resume
          </Link>

          <Link href="/projects" className="hover:text-blue-400">
            Projects
          </Link>

          <Link href="/contacts" className="hover:text-blue-400">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
