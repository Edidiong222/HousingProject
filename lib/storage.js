import { supabase } from "@/lib/supabase";

/**
 * Sanitizes a filename so it is safe for Supabase Storage paths:
 *  - Lowercased
 *  - All non-alphanumeric characters (except dots) replaced with hyphens
 *  - No leading/trailing hyphens on the base name
 */
function sanitizeFileName(originalName) {
  const parts = originalName.split(".");
  const ext = parts.length > 1 ? parts.pop().toLowerCase().replace(/[^a-z0-9]/g, "") : "jpg";
  const base = parts
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${base || "image"}.${ext}`;
}

/**
 * Builds a storage path that never starts with '/' or contains '//'.
 */
function buildStoragePath(userId, cleanFileName) {
  // Strip any accidental leading/trailing slashes from each segment
  const uid = String(userId).replace(/^\/+|\/+$/g, "");
  const ts  = Date.now();
  const rand = Math.random().toString(36).substring(2, 7);
  return `${uid}/${ts}-${rand}-${cleanFileName}`;
}

/**
 * Uploads an array of File objects to Supabase Storage
 * and returns an array of clean, encoded public URLs.
 */
export async function uploadPropertyImages(files, userId) {
  if (!files || files.length === 0) return [];

  const uploadedUrls = [];

  for (const file of files) {
    if (!file || file.size === 0) continue;

    // 1. Sanitize the file name — removes spaces, special chars, uppercasing
    const cleanFileName = sanitizeFileName(file.name);

    // 2. Build a clean path — no leading slash, no double slashes
    const storagePath = buildStoragePath(userId, cleanFileName);

    console.log("📤 Uploading to Supabase path:", storagePath);

    const { data, error } = await supabase.storage
      .from("property-images")
      .upload(storagePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type || "image/jpeg",
      });

    if (error) {
      console.error("🔴 IMAGE UPLOAD ERROR:", error.message, "| Path:", storagePath);
      continue;
    }

    // 3. Retrieve public URL using the confirmed path from the response
    const confirmedPath = data?.path ?? storagePath;
    const { data: publicUrlData } = supabase.storage
      .from("property-images")
      .getPublicUrl(confirmedPath);

    if (publicUrlData?.publicUrl) {
      // 4. encodeURI to handle any remaining special characters in the URL
      const safeUrl = encodeURI(publicUrlData.publicUrl);
      console.log("✅ Public URL:", safeUrl);
      uploadedUrls.push(safeUrl);
    } else {
      console.error("🔴 No public URL returned for path:", confirmedPath);
    }
  }

  return uploadedUrls;
}