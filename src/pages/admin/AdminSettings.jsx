import { useAuth } from "../../context/AuthContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

export default function AdminSettings() {
  useDocumentTitle("Admin Settings");
  const { isConfigured } = useAuth();

  return (
    <div className="space-y-6">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Settings</p>
        <h1 className="mt-1 font-heading text-3xl font-semibold text-ink">Settings</h1>
      </header>

      <section className="space-y-4 rounded-2xl border border-line bg-card p-6 shadow-card">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            Authentication Mode
          </p>
          <p className="mt-1 text-sm font-medium text-ink">
            Single-password administrator session (HttpOnly signed cookie, 12-hour expiry)
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            Server Password Configuration
          </p>
          <p className="mt-1 text-sm text-ink">
            {isConfigured ? "ADMIN_PASSWORD is configured" : "ADMIN_PASSWORD is not set"}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted">
            Database Security
          </p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            Public visitors have read-only access to published projects, visible skills, and profile
            data via PostgreSQL Row Level Security. All admin writes execute through authenticated
            serverless API routes using <code className="font-mono text-ink">SUPABASE_SERVICE_ROLE_KEY</code>.
          </p>
        </div>
      </section>
    </div>
  );
}
