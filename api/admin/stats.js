import { getSupabaseAdmin, requireAdmin } from "../_lib/auth.js";

export default async function handler(req, res) {
  if (!requireAdmin(req, res)) return;
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const supabase = getSupabaseAdmin();
    const [projectsRes, skillsRes] = await Promise.all([
      supabase.from("projects").select("id, published"),
      supabase.from("skills").select("id", { count: "exact", head: true }),
    ]);

    if (projectsRes.error) throw projectsRes.error;
    if (skillsRes.error) throw skillsRes.error;

    const rows = projectsRes.data || [];
    const publishedProjects = rows.filter((p) => p.published).length;
    return res.status(200).json({
      totalProjects: rows.length,
      publishedProjects,
      draftProjects: rows.length - publishedProjects,
      totalSkills: skillsRes.count ?? 0,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Failed to load stats." });
  }
}
