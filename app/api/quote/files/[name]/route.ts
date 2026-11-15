import { readQuoteFile } from "@/lib/quote-storage";
import path from "path";

export const runtime = "nodejs";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;
  const decoded = decodeURIComponent(name);
  const safeName = path.basename(decoded);

  const file = await readQuoteFile(safeName);

  if (!file) {
    return new Response("File not found", { status: 404 });
  }

  // Provide safe download headers
  const isImageOrPdf =
    file.contentType === "application/pdf" ||
    file.contentType.startsWith("image/");

  return new Response(new Uint8Array(file.data), {
    headers: {
      "Content-Type": file.contentType,
      "Content-Disposition": isImageOrPdf
        ? `inline; filename="${safeName}"`
        : `attachment; filename="${safeName}"`,
      "Cache-Control": "private, max-age=86400",
    },
  });
}
