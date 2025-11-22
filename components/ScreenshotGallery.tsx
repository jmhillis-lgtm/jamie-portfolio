// components/ScreenshotGallery.tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ScreenshotGalleryProps = {
  screenshots: string[];
  projectName: string;
};

export default function ScreenshotGallery({
  screenshots,
  projectName
}: ScreenshotGalleryProps) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {screenshots.map((src) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(src)}
            className="group text-left"
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-md border bg-slate-50 transition ring-2 ring-transparent group-hover:ring-sky-200">
              <Image
                src={src}
                alt={`${projectName} screenshot`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-contain"
                unoptimized
                priority
              />
            </div>
            <p className="mt-1 text-[11px] text-slate-500 group-hover:text-slate-600">
              Click to enlarge
            </p>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setActive(null)}
          role="presentation"
        >
          <div className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-lg bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow hover:bg-white"
            >
              Close
            </button>
            <div className="relative aspect-[16/9]">
              <Image
                src={active}
                alt={`${projectName} screenshot enlarged`}
                fill
                sizes="100vw"
                className="object-contain bg-slate-900"
                unoptimized
                priority
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
