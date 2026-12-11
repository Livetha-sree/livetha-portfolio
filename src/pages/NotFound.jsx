import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");

  return (
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">404</p>
      <h1 className="mt-3 font-heading text-4xl font-semibold">This page is not on the site.</h1>
      <p className="mt-4 text-muted">The address does not match a published page.</p>
      <Link to="/" className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-accent">
        Back to home
      </Link>
    </div>
  );
}
