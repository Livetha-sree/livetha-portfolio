import ContactCta from "../components/home/ContactCta";
import ExpertisePreview from "../components/home/ExpertisePreview";
import FeaturedProjects from "../components/home/FeaturedProjects";
import Hero from "../components/home/Hero";
import Introduction from "../components/home/Introduction";
import JourneyPreview from "../components/home/JourneyPreview";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Home() {
  useDocumentTitle("");

  return (
    <>
      <Hero />
      <Introduction />
      <ExpertisePreview />
      <FeaturedProjects />
      <JourneyPreview />
      <ContactCta />
    </>
  );
}
