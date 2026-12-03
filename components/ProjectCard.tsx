import { ExternalLink, GraduationCap, Lightbulb, UserRound, Users, Workflow } from "lucide-react";

import ProjectGallery from "@/components/ProjectGallery";
import type { Project, ProjectStatus } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  variant?: "featured" | "compact";
}

export default function ProjectCard({ project, variant = "compact" }: ProjectCardProps) {
  return variant === "featured" ? <FeaturedCard project={project} /> : <CompactCard project={project} />;
}

/* ---------- Variants ---------- */

function FeaturedCard({ project }: { project: Project }) {
  const Icon = project.icon;

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-5 lg:gap-10 lg:p-10">
        <div className="flex flex-col lg:col-span-2">
          <div className="mb-5 flex items-center justify-between gap-4">
            <IconTile icon={Icon} />
            <StatusBadge status={project.status} />
          </div>

          <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">{project.title}</h3>

          <TechList technologies={project.technologies} className="mt-4" />

          <p className="mt-5 leading-relaxed text-slate-600">{project.description}</p>

          <Narrative project={project} className="mt-6" />
          <TeamDetails project={project} />
          <LiveLink project={project} />
        </div>

        <div className="lg:col-span-3">
          <ProjectGallery title={project.title} screenshots={project.screenshots ?? []} />
        </div>
      </div>
    </article>
  );
}

function CompactCard({ project }: { project: Project }) {
  const Icon = project.icon;

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-4">
        <IconTile icon={Icon} />
        <StatusBadge status={project.status} />
      </div>

      <h3 className="text-xl font-bold text-slate-900">{project.title}</h3>

      <TechList technologies={project.technologies} className="mt-3" />

      <p className="mt-4 leading-relaxed text-slate-600">{project.description}</p>

      <Narrative project={project} className="mt-5" />
      <TeamDetails project={project} />

      {/* mt-auto pins the button to the bottom so buttons align across the row */}
      <div className="mt-auto">
        <LiveLink project={project} fullWidth />
      </div>
    </article>
  );
}

/* ---------- Shared pieces ---------- */

function IconTile({ icon: Icon }: { icon: Project["icon"] }) {
  return (
    <span className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
      <Icon size={24} aria-hidden="true" />
    </span>
  );
}

function StatusBadge({ status }: { status: ProjectStatus }) {
  const inDev = status === "in-development";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase ${
        inDev ? "bg-amber-50 text-amber-800 ring-1 ring-amber-200" : "bg-slate-100 text-slate-700 ring-1 ring-slate-200"
      }`}
    >
      <span className={`size-2 rounded-full ${inDev ? "bg-amber-500" : "bg-emerald-500"}`} aria-hidden="true" />
      {inDev ? "In Development" : "Completed"}
    </span>
  );
}

function TechList({ technologies, className = "" }: { technologies: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Technologies used">
      {technologies.map((tech) => (
        <li key={tech} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
          {tech}
        </li>
      ))}
    </ul>
  );
}

function Narrative({ project, className = "" }: { project: Project; className?: string }) {
  const items = [
    project.role && { icon: UserRound, label: project.roleLabel ?? "My Role", text: project.role },
    project.process && { icon: Workflow, label: "Development Process", text: project.process },
    {
      icon: Lightbulb,
      label: project.status === "in-development" ? "What I'm Learning" : "What I Learned",
      text: project.learningOutcomes,
    },
  ].filter(Boolean) as { icon: typeof UserRound; label: string; text: string }[];

  return (
    <dl className={`space-y-4 border-l-2 border-blue-600 pl-4 ${className}`}>
      {items.map(({ icon: Icon, label, text }) => (
        <div key={label}>
          <dt className="flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-900 uppercase">
            <Icon size={16} className="text-blue-600" aria-hidden="true" />
            {label}
          </dt>
          <dd className="mt-1 text-sm leading-relaxed text-slate-600">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Shows course and team details for academic group projects, once they are filled in. */
function TeamDetails({ project }: { project: Project }) {
  if (!project.teamProject) return null;
  const hasDetails = project.course || (project.teamMembers && project.teamMembers.length > 0);

  return (
    <div className="mt-5 rounded-lg bg-slate-50 p-4 text-sm ring-1 ring-slate-200">
      <p className="flex items-center gap-2 font-semibold text-slate-900">
        <Users size={16} className="text-blue-600" aria-hidden="true" />
        Team Project
      </p>
      {hasDetails && (
        <div className="mt-2 space-y-1 text-slate-600">
          {project.course && (
            <p className="flex items-start gap-2">
              <GraduationCap size={16} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span>
                <span className="font-medium text-slate-700">Course:</span> {project.course}
              </span>
            </p>
          )}
          {project.teamMembers && project.teamMembers.length > 0 && (
            <p>
              <span className="font-medium text-slate-700">Team members:</span> {project.teamMembers.join(", ")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function LiveLink({ project, fullWidth = false }: { project: Project; fullWidth?: boolean }) {
  if (!project.liveUrl) return null;
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit the ${project.title} live website (opens in a new tab)`}
      className={`mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
        fullWidth ? "w-full" : ""
      }`}
    >
      Visit Live Website
      <ExternalLink size={18} aria-hidden="true" />
    </a>
  );
}
