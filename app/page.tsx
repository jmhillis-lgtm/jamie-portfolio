import ResumeUpload from "@/components/ResumeUpload";
import Link from "next/link";

export const metadata = {
  title: "Jamie Hillis, RN – Portfolio & Resume",
  description:
    "Landing page to download or update Jamie Hillis' resume and view project work.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-4 py-10 md:py-16 space-y-8">
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-700">
            Welcome
          </p>
          <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            Jamie Hillis, RN
          </h1>
          <p className="mt-2 text-sm md:text-base text-slate-700 max-w-2xl">
            Clinical operations leader and nephrology RN building internal tools
            for dialysis workflows, service teams, and analytics. Download or
            refresh my latest resume below, or browse recent project case
            studies.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              View projects
            </Link>
            <a
              href="/resume/resume-latest.docx"
              download
              className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:border-slate-400"
            >
              Download resume
            </a>
          </div>
        </section>

        <ResumeUpload initialDownloadUrl="/resume/resume-latest.docx" />

        <section className="rounded-lg border bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-800">Need something else?</p>
          <p className="text-sm text-slate-600">
            Email{" "}
            <a
              href="mailto:jmhillis@gmail.com"
              className="text-sky-700 hover:underline"
            >
              jmhillis@gmail.com
            </a>{" "}
            for additional docs or deeper technical notes.
          </p>
        </section>
      </div>
    </main>
  );
}
