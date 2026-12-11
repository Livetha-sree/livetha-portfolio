import { useEffect, useMemo, useState } from "react";
import { Eye, EyeOff, Pencil, Plus, Search, Star, Trash2, Upload } from "lucide-react";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import { useToast } from "../../context/ToastContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { adminFetch, isValidHttpUrl, uploadPortfolioMedia } from "../../lib/supabase";

const emptyForm = {
  id: null,
  title: "",
  slug: "",
  category: "",
  filter_group: "Analytics",
  short_description: "",
  detailed_description: "",
  technologiesText: "",
  image_url: "",
  github_url: "",
  demo_url: "",
  featured: false,
  published: false,
  display_order: 0,
};

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function AdminProjects() {
  useDocumentTitle("Manage Projects");
  const { showToast } = useToast();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function loadProjects() {
    setLoading(true);
    setError("");
    try {
      const data = await adminFetch("/api/admin/projects");
      setProjects(data || []);
    } catch (err) {
      setError(err.message || "Failed to load projects.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [projects, search]);

  function openNew() {
    setForm({ ...emptyForm, display_order: projects.length + 1 });
    setEditing(true);
  }

  function openEdit(project) {
    setForm({
      id: project.id,
      title: project.title || "",
      slug: project.slug || "",
      category: project.category || "",
      filter_group: project.filter_group || "Analytics",
      short_description: project.short_description || "",
      detailed_description: project.detailed_description || "",
      technologiesText: Array.isArray(project.technologies) ? project.technologies.join(", ") : "",
      image_url: project.image_url || "",
      github_url: project.github_url || "",
      demo_url: project.demo_url || "",
      featured: Boolean(project.featured),
      published: Boolean(project.published),
      display_order: project.display_order ?? 0,
    });
    setEditing(true);
  }

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadPortfolioMedia(file, "projects");
      setForm((prev) => ({ ...prev, image_url: url }));
      showToast("Thumbnail uploaded.");
    } catch (err) {
      showToast(err.message || "Could not upload image.", "error");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const title = form.title.trim();
    const slug = (form.slug.trim() || slugify(title)).toLowerCase();

    if (!title || !slug || !form.category.trim()) {
      showToast("Title, slug, and category are required.", "error");
      return;
    }
    if (!isValidHttpUrl(form.github_url)) {
      showToast("Enter a valid GitHub URL starting with http:// or https://.", "error");
      return;
    }
    if (!isValidHttpUrl(form.demo_url)) {
      showToast("Enter a valid Live Demo URL starting with http:// or https://.", "error");
      return;
    }

    const technologies = form.technologiesText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const payload = {
      title,
      slug,
      category: form.category.trim(),
      filter_group: form.filter_group.trim() || "Analytics",
      short_description: form.short_description.trim(),
      detailed_description: form.detailed_description.trim(),
      technologies,
      image_url: form.image_url.trim() || null,
      github_url: form.github_url.trim() || null,
      demo_url: form.demo_url.trim() || null,
      featured: Boolean(form.featured),
      published: Boolean(form.published),
      verified: Boolean(form.published),
      status: form.published ? "Completed" : "Draft",
      display_order: Number(form.display_order) || 0,
    };

    setSaving(true);
    try {
      if (form.id) {
        await adminFetch("/api/admin/projects", {
          method: "PUT",
          body: JSON.stringify({ id: form.id, ...payload }),
        });
        showToast("Project updated.");
      } else {
        await adminFetch("/api/admin/projects", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        showToast("Project created.");
      }
      setEditing(false);
      await loadProjects();
    } catch (err) {
      showToast(err.message || "Could not save project.", "error");
    } finally {
      setSaving(false);
    }
  }

  async function toggleField(project, field) {
    const nextValue = !project[field];
    const updates =
      field === "published"
        ? {
            published: nextValue,
            verified: nextValue,
            status: nextValue ? "Completed" : "Draft",
          }
        : { [field]: nextValue };

    try {
      await adminFetch("/api/admin/projects", {
        method: "PATCH",
        body: JSON.stringify({ id: project.id, ...updates }),
      });
      showToast(
        field === "published"
          ? nextValue
            ? "Project published."
            : "Project unpublished."
          : nextValue
            ? "Marked as featured."
            : "Removed from featured.",
      );
      loadProjects();
    } catch (err) {
      showToast(err.message || "Update failed.", "error");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminFetch(`/api/admin/projects?id=${encodeURIComponent(deleteTarget.id)}`, {
        method: "DELETE",
      });
      showToast("Project deleted.");
      setDeleteTarget(null);
      loadProjects();
    } catch (err) {
      showToast(err.message || "Could not delete project.", "error");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Projects</p>
          <h1 className="mt-1 font-heading text-3xl font-semibold text-ink">Manage Projects</h1>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent-dark"
        >
          <Plus size={18} aria-hidden="true" />
          Add Project
        </button>
      </header>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects..."
          className="w-full rounded-lg border border-line bg-card py-2.5 pl-10 pr-3 text-sm text-ink outline-none focus:border-accent"
        />
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-white p-5 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {editing ? (
        <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
          <h2 className="font-heading text-xl font-semibold text-ink">
            {form.id ? "Edit Project" : "New Project"}
          </h2>
          <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-ink">Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    title: e.target.value,
                    slug: prev.id ? prev.slug : slugify(e.target.value),
                  }))
                }
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Slug *</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }))}
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 font-mono text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Category *</label>
              <input
                type="text"
                placeholder="Data Science | Machine Learning"
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Filter Group</label>
              <input
                type="text"
                placeholder="Machine Learning"
                value={form.filter_group}
                onChange={(e) => setForm((prev) => ({ ...prev, filter_group: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-ink">Short Description</label>
              <textarea
                rows={2}
                value={form.short_description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, short_description: e.target.value }))
                }
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-ink">Detailed Description</label>
              <textarea
                rows={4}
                value={form.detailed_description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, detailed_description: e.target.value }))
                }
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-ink">
                Technologies (comma-separated)
              </label>
              <input
                type="text"
                placeholder="Python, Pandas, Scikit-learn"
                value={form.technologiesText}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, technologiesText: e.target.value }))
                }
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">GitHub URL (optional)</label>
              <input
                type="url"
                placeholder="https://github.com/..."
                value={form.github_url}
                onChange={(e) => setForm((prev) => ({ ...prev, github_url: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Live Demo URL (optional)</label>
              <input
                type="url"
                placeholder="https://..."
                value={form.demo_url}
                onChange={(e) => setForm((prev) => ({ ...prev, demo_url: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Thumbnail Image</label>
              <div className="mt-1.5 flex items-center gap-3">
                <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line bg-soft px-3 text-sm text-ink hover:border-accent">
                  <Upload size={16} aria-hidden="true" />
                  {uploading ? "Uploading..." : "Upload Image"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="sr-only"
                    disabled={uploading}
                  />
                </label>
                {form.image_url ? (
                  <img
                    src={form.image_url}
                    alt="Thumbnail preview"
                    className="h-11 w-16 rounded border border-line object-cover"
                  />
                ) : null}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Display Order</label>
              <input
                type="number"
                value={form.display_order}
                onChange={(e) => setForm((prev) => ({ ...prev, display_order: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              />
            </div>
            <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
              <label className="inline-flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm((prev) => ({ ...prev, published: e.target.checked }))}
                />
                Published (visible on public site)
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
                />
                Featured on Home page
              </label>
            </div>
            <div className="flex justify-end gap-3 sm:col-span-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="min-h-11 rounded-lg border border-line px-4 text-sm font-medium text-ink"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="min-h-11 rounded-lg bg-accent px-5 text-sm font-medium text-white hover:bg-accent-dark disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Project"}
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {loading ? (
        <div className="h-40 animate-pulse rounded-2xl border border-line bg-card" />
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-card p-8 text-center text-sm text-muted">
          No projects found.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-card p-5 shadow-card sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-muted">#{project.display_order}</span>
                  <h2 className="font-heading text-lg font-semibold text-ink">{project.title}</h2>
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[11px] uppercase ${
                      project.published ? "bg-chip text-accent-dark" : "bg-soft text-muted"
                    }`}
                  >
                    {project.published ? "Published" : "Draft"}
                  </span>
                  {project.featured ? (
                    <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-[11px] uppercase text-white">
                      Featured
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs text-muted">
                  /{project.slug} · {project.category}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleField(project, "published")}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-xs font-medium text-ink hover:border-accent"
                  title={project.published ? "Unpublish" : "Publish"}
                >
                  {project.published ? <EyeOff size={14} /> : <Eye size={14} />}
                  {project.published ? "Unpublish" : "Publish"}
                </button>
                <button
                  type="button"
                  onClick={() => toggleField(project, "featured")}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-xs font-medium text-ink hover:border-accent"
                >
                  <Star size={14} />
                  {project.featured ? "Unfeature" : "Feature"}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(project)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-xs font-medium text-ink hover:border-accent"
                >
                  <Pencil size={14} />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(project)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50"
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete project?"
        message={`This will permanently remove "${deleteTarget?.title}" from your database.`}
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
