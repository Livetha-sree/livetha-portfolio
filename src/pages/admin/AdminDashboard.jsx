import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileCheck2, FileEdit, FolderKanban, Wrench } from "lucide-react";
import { adminFetch } from "../../lib/supabase";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

export default function AdminDashboard() {
  useDocumentTitle("Admin Dashboard");
  const [stats, setStats] = useState({
    totalProjects: 0,
    publishedProjects: 0,
    draftProjects: 0,
    totalSkills: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadStats() {
      setLoading(true);
      setError("");
      try {
        const data = await adminFetch("/api/admin/stats");
        if (!active) return;
        setStats(data);
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load stats.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadStats();
    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { label: "Total Projects", value: stats.totalProjects, icon: FolderKanban, to: "/admin/projects" },
    { label: "Published Projects", value: stats.publishedProjects, icon: FileCheck2, to: "/admin/projects" },
    { label: "Draft Projects", value: stats.draftProjects, icon: FileEdit, to: "/admin/projects" },
    { label: "Total Skills", value: stats.totalSkills, icon: Wrench, to: "/admin/skills" },
  ];

  return (
    <div className="space-y-8">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Overview</p>
        <h1 className="mt-2 font-heading text-3xl font-semibold text-ink">Dashboard</h1>
        <p className="mt-2 text-sm text-muted">
          Live counts from your Supabase database. Changes here update the public portfolio.
        </p>
      </header>

      {error ? (
        <div className="rounded-2xl border border-red-200 bg-white p-5 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-28 animate-pulse rounded-2xl border border-line bg-card p-5"
            />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                to={card.to}
                className="rounded-2xl border border-line bg-card p-5 shadow-card transition-all hover:border-accent/50 hover:shadow-card-hover"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted">{card.label}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-chip text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-heading text-3xl font-semibold text-ink">{card.value}</p>
              </Link>
            );
          })}
        </div>
      )}

      <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
        <h2 className="font-heading text-xl font-semibold text-ink">Quick actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            to="/admin/projects"
            className="inline-flex min-h-11 items-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent-dark"
          >
            Manage Projects
          </Link>
          <Link
            to="/admin/skills"
            className="inline-flex min-h-11 items-center rounded-lg border border-line bg-card px-4 text-sm font-medium text-ink hover:border-accent"
          >
            Manage Skills
          </Link>
          <Link
            to="/admin/profile"
            className="inline-flex min-h-11 items-center rounded-lg border border-line bg-card px-4 text-sm font-medium text-ink hover:border-accent"
          >
            Manage Profile
          </Link>
        </div>
      </section>
    </div>
  );
}
