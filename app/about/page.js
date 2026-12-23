import { PageHero, CTABand, StatsBand } from "@/components/sections/Shared";
import {
  AboutIntro,
  CultureGrid,
  Founders,
  Story,
  Timeline,
  VisionMission,
} from "@/components/sections/AboutSections";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us: Our Founders, Principles & Story",
  description:
    "BroadArks was founded in 2014 by Pankaj Dutta and Kaveri Dutta to bring enterprise, technology and human development under one shared ambition.",
  path: "/about",
  image: "/og/about.png",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About BroadArks"
        title="One company, four ways of asking"
        accent="the same question."
        lead="Founded in 2014 by Pankaj Dutta and Kaveri Dutta, BroadArks brings enterprise, technology and human development under one shared ambition: to create meaningful progress for people, businesses and communities."
        meta={[
          { label: "Founded", value: "2014" },
          { label: "Headquarters", value: "Bhopal, India" },
          { label: "Structure", value: "Parent company" },
          { label: "Divisions", value: "Four, incl. a foundation" },
        ]}
      />
      <AboutIntro />
      <VisionMission />
      <Story />
      <StatsBand tone="shell" />
      <Founders />
      <Timeline />
      <CultureGrid />
      <CTABand
        eyebrow="Join us"
        title="If this sounds like your kind of work."
        text="We are always interested in collaborating with people, institutions, and partners who measure time in decades rather than quarters."
        primary={{ href: "/contact", label: "Start a conversation" }}
        secondary={{ href: "/blog", label: "Explore our journal" }}
      />
    </>
  );
}
