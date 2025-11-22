import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
const ALLOWED_EXT = new Set(["pdf", "doc", "docx"]);

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("resume");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No file uploaded. Please select a file." },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File too large. Max size is 10MB." },
        { status: 400 }
      );
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!ALLOWED_EXT.has(ext)) {
      return NextResponse.json(
        { error: "Unsupported file type. Upload a PDF, DOC, or DOCX." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const resumeDir = path.join(process.cwd(), "public", "resume");
    await fs.mkdir(resumeDir, { recursive: true });

    const safeBase =
      file.name
        .split(".")
        .slice(0, -1)
        .join(".")
        .replace(/[^a-zA-Z0-9_-]/g, "_")
        .slice(0, 60) || "resume";

    const originalName = `${safeBase}.${ext}`;
    const originalPath = path.join(resumeDir, originalName);
    await fs.writeFile(originalPath, buffer);

    const latestName = `resume-latest.${ext}`;
    const latestPath = path.join(resumeDir, latestName);
    await fs.writeFile(latestPath, buffer);

    return NextResponse.json({
      ok: true,
      url: `/resume/${latestName}`,
      original: `/resume/${originalName}`,
    });
  } catch (error) {
    console.error("Resume upload failed", error);
    return NextResponse.json(
      { error: "Upload failed. Please try again." },
      { status: 500 }
    );
  }
}
