import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import { CircleCheckBig, Hammer } from "lucide-react";

import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Moses Francis",
  description:
    "Software projects by Moses Francis, including client work in development and completed full-stack web applications.",
};

export default function Projects() {
  const inDevelopment = projects.filter((p) => p.status === "in-development");
  const completed = projects.filter((p) => p.status === "completed");

  return (
    <main className="flex-1 bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:py-20">
        {/* Introduction */}
        <header className="max-w-3xl">
          <p className="mb-3 font-semibold tracking-wider text-blue-600 uppercase">Portfolio</p>
          <h1 className="text-4xl font-bold sm:text-5xl">My Projects</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            A selection of the software I have built, from client applications I am developing now
            to completed team and individual projects. Each project includes the technologies I
            used, my role, and what I learned along the way.
          </p>
        </header>

        <ProjectSection
          id="in-development"
          icon={Hammer}
          title="Currently in Development"
          subtitle="Active projects I am designing and building."
          count={inDevelopment.length}
        >
          <div className="space-y-10">
            {inDevelopment.map((project) => (
              <ProjectCard key={project.slug} project={project} variant="featured" />
            ))}
          </div>
        </ProjectSection>

        <ProjectSection
          id="completed"
          icon={CircleCheckBig}
          title="Completed Projects"
          subtitle="Finished applications you can explore through their live websites."
          count={completed.length}
        >
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {completed.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </ProjectSection>
      </div>
    </main>
  );
}

function ProjectSection({
  id,
  icon: Icon,
  title,
  subtitle,
  count,
  children,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className="mt-16 lg:mt-20">
      <div className="mb-8 flex items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-4">
          <span className="flex size-11 items-center justify-center rounded-xl bg-slate-900 text-white">
            <Icon size={22} aria-hidden="true" />
          </span>
          <div>
            <h2 id={`${id}-heading`} className="text-2xl font-bold sm:text-3xl">
              {title}
            </h2>
            <p className="mt-1 text-slate-600">{subtitle}</p>
          </div>
        </div>
        <span className="hidden shrink-0 text-sm font-medium text-slate-500 sm:block">
          {count} {count === 1 ? "project" : "projects"}
        </span>
      </div>
      {children}
    </section>
  );
}
