import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Loader2, Lock } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

export default function AdminLogin() {
  useDocumentTitle("Admin Login");
  const { session, loading, isConfigured, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!loading && session) {
    const dest = location.state?.from || "/admin/dashboard";
    return <Navigate to={dest} replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!password) {
      setError("Enter the administrator password.");
      return;
    }

    setSubmitting(true);
    try {
      await signIn(password);
      const dest = location.state?.from || "/admin/dashboard";
      navigate(dest, { replace: true });
    } catch (err) {
      setError(err.message || "Invalid administrator password.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-5 py-12">
      <div className="w-full max-w-md rounded-2xl border border-line bg-card p-6 shadow-card sm:p-8">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-white">
            <Lock size={18} aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              Admin Access
            </p>
            <h1 className="font-heading text-2xl font-semibold text-ink">Sign in</h1>
          </div>
        </div>

        {!isConfigured ? (
          <div className="mt-6 rounded-xl border border-dashed border-accent/50 bg-chip p-4 text-sm leading-relaxed text-ink">
            <code className="font-mono">ADMIN_PASSWORD</code> is not configured on the server yet.
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-ink">
              Administrator Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-line bg-card px-3 py-2.5 text-sm text-ink outline-none focus:border-accent"
              required
            />
          </div>

          {error ? (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white transition-colors hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-line pt-4 text-center">
          <Link to="/" className="text-sm font-medium text-accent hover:underline">
            Return to public portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
