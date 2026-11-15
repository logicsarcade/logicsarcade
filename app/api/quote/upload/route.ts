import { NextResponse } from "next/server";
import path from "path";
import { ALLOWED_DOC_TYPES, saveQuoteFile } from "@/lib/quote-storage";

export const runtime = "nodejs";
const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15 MB

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file was uploaded." }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File exceeds 15 MB limit. Please upload a smaller file." },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name).toLowerCase();
    const contentType = ALLOWED_DOC_TYPES[ext];

    if (!contentType) {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload a PDF, Word document, image, or ZIP." },
        { status: 400 }
      );
    }

    const baseName = path.basename(file.name, ext);
    const buffer = Buffer.from(await file.arrayBuffer());

    const savedName = await saveQuoteFile(baseName, ext, buffer, contentType);

    return NextResponse.json({
      ok: true,
      url: `/api/quote/files/${encodeURIComponent(savedName)}`,
      name: file.name,
      size: file.size,
    });
  } catch (error) {
    console.error("[Quote Upload Error]:", error);
    return NextResponse.json(
      { error: "Failed to upload file. Please try again." },
      { status: 500 }
    );
  }
}
