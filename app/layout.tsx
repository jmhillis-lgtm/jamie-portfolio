// app/layout.tsx
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Jamie Hillis, RN – Clinical Ops & Health Tech",
  description:
    "Clinical operations leader and nephrology RN building internal tools and workflows for dialysis and service optimization.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">
        <div className="min-h-screen flex flex-col">
          {/* HEADER / NAV */}
          <header className="border-b bg-white/80 backdrop-blur">
            <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between gap-4">
              <Link href="/" className="flex flex-col">
                <span className="text-sm font-semibold tracking-tight">
                  Jamie Hillis, RN
                </span>
                <span className="text-[11px] text-slate-500 uppercase tracking-[0.16em]">
                  Clinical Ops • Nephrology • Health Tech
                </span>
              </Link>
              <nav className="flex gap-5 text-sm">
                <Link
                  href="/projects"
                  className="text-slate-700 hover:text-sky-700"
                >
                  Projects
                </Link>
              </nav>
            </div>
          </header>

          {/* MAIN CONTENT */}
          <main className="flex-1">{children}</main>

          {/* FOOTER */}
          <footer className="border-t bg-white">
            <div className="mx-auto max-w-5xl px-4 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <p className="text-xs text-slate-500">
                © {new Date().getFullYear()} Jamie Hillis. All rights reserved.
              </p>
              <p className="text-xs text-slate-500">
                Florence, AL •{" "}
                <a
                  href="mailto:jmhillis@gmail.com"
                  className="text-sky-700 hover:underline"
                >
                  jmhillis@gmail.com
                </a>
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
