// app/projects/page.tsx
import ProjectCard from "@/components/ProjectCard";
import { projects } from "../../lib/projects";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-4 py-10 md:py-16">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Projects</h1>
          <p className="mt-2 text-sm md:text-base text-slate-600 max-w-2xl">
            Internal tools and prototypes focused on improving dialysis
            operations, service workflows, and clinical team performance.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </main>
  );
}
