import { useEffect, useState } from "react";
import { Upload } from "lucide-react";
import { profile as fallbackProfile } from "../../data/profile";
import { useToast } from "../../context/ToastContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { adminFetch, isValidHttpUrl, uploadPortfolioMedia } from "../../lib/supabase";

export default function AdminProfile() {
  useDocumentTitle("Manage Profile");
  const { showToast } = useToast();
  const [form, setForm] = useState({
    name: fallbackProfile.name,
    headline: fallbackProfile.headline,
    subtitle: fallbackProfile.subtitle,
    hero_description: fallbackProfile.description,
    photo_url: fallbackProfile.photo.src,
    github_url: fallbackProfile.social.github,
    linkedin_url: fallbackProfile.social.linkedin,
    email: fallbackProfile.social.email,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await adminFetch("/api/admin/profile");
        if (!active) return;
        if (data) {
          setForm({
            name: data.name || "",
            headline: data.headline || "",
            subtitle: data.subtitle || "",
            hero_description: data.hero_description || "",
            photo_url: data.photo_url || "",
            github_url: data.github_url || "",
            linkedin_url: data.linkedin_url || "",
            email: data.email || "",
          });
        }
      } catch {
        // Keep fallback values if server profile isn't loaded yet
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  async function handlePhotoUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadPortfolioMedia(file, "profile");
      setForm((prev) => ({ ...prev, photo_url: url }));
      showToast("Profile photo uploaded.");
    } catch (err) {
      showToast(err.message || "Could not upload photo.", "error");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!isValidHttpUrl(form.github_url) || !isValidHttpUrl(form.linkedin_url)) {
      showToast("Enter valid http:// or https:// URLs for GitHub and LinkedIn.", "error");
      return;
    }

    setSaving(true);
    try {
      await adminFetch("/api/admin/profile", {
        method: "PUT",
        body: JSON.stringify({
          name: form.name.trim(),
          headline: form.headline.trim(),
          subtitle: form.subtitle.trim(),
          hero_description: form.hero_description.trim(),
          photo_url: form.photo_url.trim() || null,
          github_url: form.github_url.trim() || null,
          linkedin_url: form.linkedin_url.trim() || null,
          email: form.email.trim() || null,
        }),
      });
      showToast("Profile updated.");
    } catch (err) {
      showToast(err.message || "Could not update profile.", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Profile</p>
        <h1 className="mt-1 font-heading text-3xl font-semibold text-ink">Manage Profile</h1>
        <p className="mt-2 text-sm text-muted">
          Updates here reflect on the public Home and About pages. Your resume PDF remains unchanged.
        </p>
      </header>

      {loading ? (
        <div className="h-64 animate-pulse rounded-2xl border border-line bg-card" />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid gap-5 rounded-2xl border border-line bg-card p-6 shadow-card sm:grid-cols-2"
        >
          <div>
            <label className="block text-sm font-medium text-ink">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">Professional Headline</label>
            <input
              type="text"
              value={form.headline}
              onChange={(e) => setForm((prev) => ({ ...prev, headline: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-ink">Subtitle</label>
            <input
              type="text"
              value={form.subtitle}
              onChange={(e) => setForm((prev) => ({ ...prev, subtitle: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-ink">Hero Description</label>
            <textarea
              rows={3}
              value={form.hero_description}
              onChange={(e) => setForm((prev) => ({ ...prev, hero_description: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-ink">Profile Photograph</label>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              {form.photo_url ? (
                <img
                  src={form.photo_url}
                  alt="Current profile"
                  className="h-16 w-16 rounded-xl border border-line object-cover object-top"
                />
              ) : null}
              <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-line bg-soft px-4 text-sm text-ink hover:border-accent">
                <Upload size={16} aria-hidden="true" />
                {uploading ? "Uploading..." : "Upload New Photo"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                  disabled={uploading}
                />
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">GitHub URL</label>
            <input
              type="url"
              value={form.github_url}
              onChange={(e) => setForm((prev) => ({ ...prev, github_url: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">LinkedIn URL</label>
            <input
              type="url"
              value={form.linkedin_url}
              onChange={(e) => setForm((prev) => ({ ...prev, linkedin_url: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-ink">Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              className="mt-1.5 w-full rounded-lg border border-line px-3 py-2.5 text-sm"
            />
          </div>
          <div className="flex justify-end sm:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="min-h-11 rounded-lg bg-accent px-5 text-sm font-medium text-white hover:bg-accent-dark disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Profile"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
