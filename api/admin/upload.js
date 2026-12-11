import { getSupabaseAdmin, requireAdmin } from "../_lib/auth.js";

export default async function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { fileName, contentType, base64, folder = "uploads" } = req.body || {};
    if (!fileName || !base64) {
      return res.status(400).json({ error: "fileName and base64 are required." });
    }

    const ext = fileName.split(".").pop()?.toLowerCase() || "jpg";
    const safeName = fileName
      .replace(/\.[^/.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 40);
    const path = `${folder}/${Date.now()}-${safeName || "image"}.${ext}`;
    const buffer = Buffer.from(base64, "base64");

    const supabase = getSupabaseAdmin();
    const { error: uploadError } = await supabase.storage
      .from("portfolio-media")
      .upload(path, buffer, { upsert: false, contentType: contentType || "image/jpeg" });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from("portfolio-media").getPublicUrl(path);
    return res.status(200).json({ url: data.publicUrl });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Image upload failed." });
  }
}
