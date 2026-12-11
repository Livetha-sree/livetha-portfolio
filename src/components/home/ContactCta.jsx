import { profile } from "../../data/profile";
import Button from "../common/Button";
import Reveal from "../common/Reveal";

export default function ContactCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <Reveal>
        <div className="rounded-2xl bg-ink px-6 py-10 text-white sm:px-10 sm:py-12">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/60">
            Contact
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s connect and create something meaningful.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75">
            {profile.name} is open to entry-level Data Analyst, Data Scientist, and AI / Machine Learning conversations.
          </p>
          <div className="mt-6">
            <Button to="/contact" variant="accent">
              Go to contact
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
