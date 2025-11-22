// components/ProjectCard.tsx
"use client";

import Link from "next/link";
import type { Project } from "@/lib/projects";

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <Link href={`/projects/${project.slug}`} className="block">
      <article className="border rounded-lg p-4 md:p-5 shadow-sm bg-white flex flex-col gap-3 hover:shadow-md transition-shadow">
        <header>
          <h3 className="text-lg font-semibold text-slate-900">
            {project.name}
          </h3>
          <p className="text-sm text-slate-500">{project.status}</p>
          <p className="text-sm italic text-slate-500">{project.role}</p>
        </header>

        <p className="text-sm text-slate-700">{project.summary}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="inline-block rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-1 mt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] uppercase tracking-wide text-slate-400"
            >
              #{tag}
            </span>
          ))}
        </div>

        <p className="mt-3 text-xs text-sky-700 font-medium">
          View project →
        </p>
      </article>
    </Link>
  );
}
