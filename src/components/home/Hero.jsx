import { ArrowRight } from "lucide-react";
import { useProfile } from "../../lib/portfolioData";
import Button from "../common/Button";
import Reveal from "../common/Reveal";
import SocialLinks from "../common/SocialLinks";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  const { profile } = useProfile();

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
      <Reveal>
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
          {profile.name}
        </p>
        <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {profile.headline}
        </h1>
        <p className="mt-4 font-heading text-xl font-medium text-accent sm:text-2xl">
          {profile.subtitle}
        </p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.description}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/projects">
            Explore My Projects
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
          <Button to="/contact" variant="secondary">
            Let&apos;s Connect
          </Button>
        </div>
        <div className="mt-8">
          <SocialLinks showLabels showMissing />
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <HeroVisual />
      </Reveal>
    </section>
  );
}
