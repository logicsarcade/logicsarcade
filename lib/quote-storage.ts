import { createServerClient } from "@/lib/supabase-server";
import fs from "fs";
import path from "path";

export const QUOTE_BUCKET = "quote-attachments";

// Fallback folder on disk
const FALLBACK_DIR = path.join(process.cwd(), "uploads", "quotes");
try {
  fs.mkdirSync(FALLBACK_DIR, { recursive: true });
} catch {
  // ignore
}

export const ALLOWED_DOC_TYPES: Record<string, string> = {
  ".pdf": "application/pdf",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".txt": "text/plain",
  ".rtf": "application/rtf",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".csv": "text/csv",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".zip": "application/zip",
};

let ready = false;
async function ensureQuoteBucket() {
  if (ready) return;
  try {
    const sb = createServerClient();
    const { data } = await sb.storage.getBucket(QUOTE_BUCKET);
    if (!data) {
      const { error } = await sb.storage.createBucket(QUOTE_BUCKET, { public: false });
      if (error && !/exists/i.test(error.message)) {
        console.warn("[ensureQuoteBucket] Could not create bucket:", error.message);
      }
    }
  } catch (err) {
    console.warn("[ensureQuoteBucket] Supabase error:", err);
  }
  ready = true;
}

/** Saves an uploaded quote file and returns safe name */
export async function saveQuoteFile(
  baseName: string,
  ext: string,
  buffer: Buffer,
  contentType: string
): Promise<string> {
  await ensureQuoteBucket();
  const timestamp = Date.now();
  const safeBase = baseName.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40) || "doc";
  const fileName = `quote_${timestamp}_${safeBase}${ext}`;

  // 1. Try Supabase Storage
  try {
    const sb = createServerClient();
    const { error } = await sb.storage.from(QUOTE_BUCKET).upload(fileName, buffer, {
      contentType,
      upsert: false,
    });
    if (!error) {
      return fileName;
    }
    console.warn("[saveQuoteFile] Supabase upload error:", error.message);
  } catch (err) {
    console.warn("[saveQuoteFile] Supabase exception:", err);
  }

  // 2. Fallback to local disk
  try {
    const dest = path.join(FALLBACK_DIR, fileName);
    fs.writeFileSync(dest, buffer);
    return fileName;
  } catch (err) {
    throw new Error(`Failed to save file: ${(err as Error).message}`);
  }
}

/** Reads a quote file by safe name */
export async function readQuoteFile(fileName: string): Promise<{ data: Buffer; contentType: string } | null> {
  const safeName = path.basename(fileName);
  const ext = path.extname(safeName).toLowerCase();
  const contentType = ALLOWED_DOC_TYPES[ext] || "application/octet-stream";

  // 1. Try Supabase Storage
  try {
    const sb = createServerClient();
    const { data, error } = await sb.storage.from(QUOTE_BUCKET).download(safeName);
    if (!error && data) {
      return { data: Buffer.from(await data.arrayBuffer()), contentType };
    }
  } catch {
    // fallback
  }

  // 2. Try Local Disk
  try {
    const diskPath = path.join(FALLBACK_DIR, safeName);
    if (fs.existsSync(diskPath)) {
      return { data: fs.readFileSync(diskPath), contentType };
    }
  } catch {
    // fallback
  }

  return null;
}
