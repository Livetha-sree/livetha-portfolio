import ContactForm from "../components/contact/ContactForm";
import PageHeader from "../components/common/PageHeader";
import SocialLinks from "../components/common/SocialLinks";
import { profile } from "../data/profile";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Contact() {
  useDocumentTitle("Contact");
  const missing = [
    profile.social.linkedin ? null : "LinkedIn",
    profile.social.email ? null : "Email",
  ].filter(Boolean);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Connect and Create Something Meaningful."
        description="Interested in discussing Data Analyst, Data Scientist, or AI / Machine Learning entry-level opportunities? Send a message below."
      />
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="rounded-2xl border border-line bg-card p-6 shadow-card sm:p-8">
          <ContactForm />
        </section>
        <aside className="h-fit space-y-4 rounded-2xl border border-line bg-card p-6 shadow-card">
          <h2 className="font-heading text-xl font-semibold">Direct links</h2>
          <SocialLinks showLabels />
          {missing.length > 0 ? (
            <p className="text-sm leading-relaxed text-muted">
              {missing.join(" and ")} {missing.length > 1 ? "are" : "is"} not listed yet. Add the
              URL or address in <code className="font-mono text-ink">src/data/profile.js</code>.
            </p>
          ) : null}
          {!import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ? (
            <p className="text-xs leading-relaxed text-muted">
              Note: Set <code className="font-mono text-ink">VITE_WEB3FORMS_ACCESS_KEY</code> in your environment to enable direct form delivery.
            </p>
          ) : null}
        </aside>
      </div>
    </>
  );
}
