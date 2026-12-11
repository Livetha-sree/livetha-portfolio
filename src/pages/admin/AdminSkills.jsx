import { useEffect, useState } from "react";
import { Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import { useToast } from "../../context/ToastContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { adminFetch } from "../../lib/supabase";

const SKILL_CATEGORIES = [
  "Programming Languages",
  "Data Analytics",
  "Databases",
  "Machine Learning",
  "Data Visualization",
  "Development Tools",
  "Complementary Skills",
];

const ICON_OPTIONS = [
  "Code2",
  "Database",
  "DatabaseZap",
  "Table2",
  "Grid3x3",
  "Sheet",
  "PieChart",
  "Filter",
  "Search",
  "BarChart3",
  "Sigma",
  "Boxes",
  "TrendingUp",
  "Tags",
  "GitBranch",
  "Trees",
  "Zap",
  "SlidersHorizontal",
  "Scale",
  "LineChart",
  "Spline",
  "Github",
  "AppWindow",
  "NotebookPen",
  "SquareCode",
  "Globe",
  "Circle",
];

const emptySkill = {
  id: null,
  name: "",
  category: "Programming Languages",
  icon: "Code2",
  proficiency_label: "",
  visible: true,
  display_order: 1,
};

export default function AdminSkills() {
  useDocumentTitle("Manage Skills");
  const { showToast } = useToast();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(emptySkill);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function loadSkills() {
    setLoading(true);
    setError("");
    try {
      const data = await adminFetch("/api/admin/skills");
      setSkills(data || []);
    } catch (err) {
      setError(err.message || "Failed to load skills.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSkills();
  }, []);

  function openNew() {
    setForm({ ...emptySkill, display_order: skills.length + 1 });
    setEditing(true);
  }

  function openEdit(skill) {
    setForm({
      id: skill.id,
      name: skill.name || "",
      category: skill.category || SKILL_CATEGORIES[0],
      icon: skill.icon || "Circle",
      proficiency_label: skill.proficiency_label || "",
      visible: Boolean(skill.visible),
      display_order: skill.display_order ?? 0,
    });
    setEditing(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim()) {
      showToast("Skill name is required.", "error");
      return;
    }

    const payload = {
      name: form.name.trim(),
      category: form.category,
      icon: form.icon || "Circle",
      proficiency_label: form.proficiency_label.trim() || null,
      visible: Boolean(form.visible),
      display_order: Number(form.display_order) || 0,
    };

    setSaving(true);
    try {
      if (form.id) {
        await adminFetch("/api/admin/skills", {
          method: "PUT",
          body: JSON.stringify({ id: form.id, ...payload }),
        });
        showToast("Skill updated.");
      } else {
        await adminFetch("/api/admin/skills", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        showToast("Skill added.");
      }
      setEditing(false);
      await loadSkills();
    } catch (err) {
      showToast(err.message || "Could not save skill.", "error");
    } finally {
      setSaving(false);
    }
  }

  async function toggleVisibility(skill) {
    const nextVisible = !skill.visible;
    try {
      await adminFetch("/api/admin/skills", {
        method: "PATCH",
        body: JSON.stringify({ id: skill.id, visible: nextVisible }),
      });
      showToast(nextVisible ? "Skill shown on public site." : "Skill hidden from public site.");
      loadSkills();
    } catch (err) {
      showToast(err.message || "Update failed.", "error");
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminFetch(`/api/admin/skills?id=${encodeURIComponent(deleteTarget.id)}`, {
        method: "DELETE",
      });
      showToast("Skill deleted.");
      setDeleteTarget(null);
      loadSkills();
    } catch (err) {
      showToast(err.message || "Could not delete skill.", "error");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Skills</p>
          <h1 className="mt-1 font-heading text-3xl font-semibold text-ink">Manage Skills</h1>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent-dark"
        >
          <Plus size={18} aria-hidden="true" />
          Add Skill
        </button>
      </header>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-white p-5 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {editing ? (
        <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
          <h2 className="font-heading text-xl font-semibold text-ink">
            {form.id ? "Edit Skill" : "New Skill"}
          </h2>
          <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-ink">Skill Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-line bg-card px-3 py-2.5 text-sm"
              >
                {SKILL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Icon</label>
              <select
                value={form.icon}
                onChange={(e) => setForm((prev) => ({ ...prev, icon: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-line bg-card px-3 py-2.5 text-sm"
              >
                {ICON_OPTIONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">
                Optional Proficiency Label
              </label>
              <input
                type="text"
                placeholder="Leave blank unless verified"
                value={form.proficiency_label}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, proficiency_label: e.target.value }))
                }
                className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              />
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
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={form.visible}
                  onChange={(e) => setForm((prev) => ({ ...prev, visible: e.target.checked }))}
                />
                Visible on public Skills page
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
                {saving ? "Saving..." : "Save Skill"}
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {loading ? (
        <div className="h-40 animate-pulse rounded-2xl border border-line bg-card" />
      ) : skills.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line bg-card p-8 text-center text-sm text-muted">
          No skills found.
        </div>
      ) : (
        <div className="space-y-3">
          {skills.map((skill) => (
            <article
              key={skill.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-card p-4 shadow-card sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-muted">#{skill.display_order}</span>
                  <h2 className="font-heading text-base font-semibold text-ink">{skill.name}</h2>
                  <span className="rounded-md bg-chip px-2 py-0.5 text-xs text-ink">
                    {skill.category}
                  </span>
                  {!skill.visible ? (
                    <span className="rounded-md bg-soft px-2 py-0.5 font-mono text-[11px] uppercase text-muted">
                      Hidden
                    </span>
                  ) : null}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleVisibility(skill)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-xs font-medium text-ink hover:border-accent"
                >
                  {skill.visible ? <EyeOff size={14} /> : <Eye size={14} />}
                  {skill.visible ? "Hide" : "Show"}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(skill)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-line px-3 text-xs font-medium text-ink hover:border-accent"
                >
                  <Pencil size={14} />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(skill)}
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
        title="Delete skill?"
        message={`This will permanently remove "${deleteTarget?.name}" from your database.`}
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
