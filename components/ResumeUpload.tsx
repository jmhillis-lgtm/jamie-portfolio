// components/ResumeUpload.tsx
"use client";

import { useState } from "react";

type ResumeUploadProps = {
  initialDownloadUrl: string;
};

export default function ResumeUpload({
  initialDownloadUrl,
}: ResumeUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "uploading" | "success" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState(initialDownloadUrl);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!file) {
      setStatus("error");
      setMessage("Select a PDF, DOC, or DOCX first.");
      return;
    }

    setStatus("uploading");
    setMessage(null);

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const response = await fetch("/api/resume", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Upload failed.");
      }

      setStatus("success");
      setMessage("Resume uploaded. Download link updated.");
      if (data?.url) {
        setDownloadUrl(data.url);
      }
      setFile(null);
    } catch (error: any) {
      setStatus("error");
      setMessage(error?.message || "Upload failed.");
    }
  };

  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">Current resume</p>
          <p className="text-xs text-slate-500">
            Download the latest file or upload a replacement.
          </p>
        </div>
        <a
          href={downloadUrl}
          download
          className="inline-flex items-center rounded-md bg-sky-700 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-800"
        >
          Download copy
        </a>
      </div>

      <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3">
        <label className="text-xs font-semibold text-slate-700" htmlFor="resume">
          Upload new resume
        </label>
        <input
          id="resume"
          name="resume"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="text-sm text-slate-700 file:mr-3 file:rounded-md file:border file:border-slate-200 file:bg-white file:px-3 file:py-2 file:text-xs file:font-semibold file:text-slate-700 hover:file:border-slate-300"
        />
        <p className="text-[11px] text-slate-500">
          Accepted: PDF, DOC, DOCX. Max 10MB.
        </p>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={status === "uploading"}
            className="inline-flex items-center rounded-md bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {status === "uploading" ? "Uploading..." : "Upload"}
          </button>
          {status === "success" && (
            <span className="text-xs text-emerald-600">{message}</span>
          )}
          {status === "error" && (
            <span className="text-xs text-red-600">{message}</span>
          )}
        </div>
      </form>
    </div>
  );
}
