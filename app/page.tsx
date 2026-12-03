import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-slate-50 text-slate-900 flex-1">
      <section className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Introduction */}
        <div>
          <p className="text-blue-600 font-semibold uppercase tracking-wider mb-4">
            Welcome to my portfolio
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mb-5">
            Hi, I&apos;m Moses Francis.
          </h1>

          <h2 className="text-2xl text-blue-600 font-semibold mb-4">
            Aspiring Software Engineer
          </h2>

          <p className="text-lg text-slate-600 mb-4">
            Computer Science Student | North Dakota State University
          </p>

          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            I am passionate about software development and building applications
            that solve real-world problems. I enjoy working with web
            technologies, mobile applications, and database systems.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              View My Projects
            </Link>

            <Link
              href="/resume"
              className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
            >
              View Resume
            </Link>
          </div>
        </div>

        {/* Profile Picture */}
        <div className="flex justify-center">
          <Image
            src="/images/my_profile.png"
            alt="Professional portrait of Moses Francis"
            width={400}
            height={480}
            priority
            className="rounded-2xl shadow-xl w-full max-w-sm object-cover"
          />
        </div>
      </section>
    </main>
  );
}
