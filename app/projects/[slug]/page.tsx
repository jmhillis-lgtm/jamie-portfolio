// app/projects/[slug]/page.tsx
import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import ScreenshotGallery from "@/components/ScreenshotGallery";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const projectDetails: Record<
  string,
  {
    problem: string;
    solution: string;
    users: string;
    highlights: string[];
    extraContext?: string;
    screenshots?: string[];
  }
> = {
  medtrain: {
    problem:
      "Deployment schedules, travel logistics, and site documentation for clinical implementation teams were spread across multiple spreadsheets, email threads, and ad-hoc trackers.",
    solution:
      "MedTrain centralizes specialists, customer locations, and training events into one system built on a CSV + Python data model.",
    users:
      "Implementation specialists, remote deployment teams, clinical operations leadership.",
    highlights: [
      "Unifies schedules + travel + training documentation",
      "CSV-based storage — lightweight for rapid prototyping",
      "Designed for real-world deployment constraints"
    ],
    screenshots: [
      "/projects/medtrain-1.png",
      "/projects/medtrain-2.png",
      "/projects/medtrain-3.png"
    ]
  },

  "service-tracker-pro": {
    problem:
      "Machine issues and service activity were scattered across emails and texts with no way to track error trends or workload.",
    solution:
      "Service Tracker Pro adds ticketing workflows, machine/error tracking, and dashboards with role-based access.",
    users:
      "Field techs, support teams, and operations leaders.",
    highlights: [
      "End-to-end ticketing and machine history",
      "Error analytics for root cause investigation",
      "Role-based access + bulk import"
    ],
    screenshots: [
      "/projects/service-tracker-1.png?v=2",
      "/projects/service-tracker-2.png?v=2"
    ]
  }
};


export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return notFound();
  }

  const details = projectDetails[slug];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 md:py-16">
      <Link
        href="/projects"
        className="text-xs text-sky-700 hover:underline uppercase tracking-[0.18em]"
      >
        ← Back to Projects
      </Link>

      <header className="mt-4 mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-700">
          Case Study
        </p>
        <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
          {project.name}
        </h1>
        <p className="mt-1 text-sm text-slate-500">{project.status}</p>
        <p className="mt-1 text-sm text-slate-500 italic">{project.role}</p>
      </header>

      {/* Overview */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Overview</h2>
        <p className="text-sm md:text-base text-slate-700">
          {project.summary}
        </p>
      </section>

      {/* Problem */}
      {details && (
        <>
          <section className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Problem</h2>
            <p className="text-sm md:text-base text-slate-700">
              {details.problem}
            </p>
          </section>

          {/* Solution */}
          <section className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Solution</h2>
            <p className="text-sm md:text-base text-slate-700">
              {details.solution}
            </p>
          </section>

          {/* Who it serves */}
          <section className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Who It Serves</h2>
            <p className="text-sm md:text-base text-slate-700">
              {details.users}
            </p>
          </section>

          {/* Highlights */}
          <section className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Key Highlights</h2>
            <ul className="list-disc pl-5 text-sm md:text-base text-slate-700 space-y-1">
              {details.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Tech snapshot */}
          <section className="mb-6">
            <h2 className="text-lg font-semibold mb-2">Technical Snapshot</h2>
            <div className="flex flex-wrap gap-2 mb-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="inline-block rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>
            {details.extraContext && (
              <p className="text-sm md:text-base text-slate-700">
                {details.extraContext}
              </p>
            )}
          </section>

          {/* Screenshots */}
          {details.screenshots && details.screenshots.length > 0 && (
            <section className="mb-8">
              <h2 className="text-lg font-semibold mb-2">Screenshots</h2>
              <ScreenshotGallery
                screenshots={details.screenshots}
                projectName={project.name}
              />
            </section>
          )}
        </>
      )}

      <section className="mt-8 pt-4 border-t border-slate-200">
        <p className="text-xs text-slate-500">
          Detailed code and additional internal notes are available on request
          for interview or internal review.
        </p>
      </section>
    </main>
  );
}
