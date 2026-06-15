import { AboutHeroSection } from "@/sections/AboutHeroSection";
import { CEOSpotlightSection } from "@/sections/CEOSpotlightSection";
import { InstigateGrowthSection } from "@/sections/InstigateGrowthSection";
import { QualitySection } from "@/sections/QualitySection";
import { GainsSection } from "@/sections/GainsSection";
import { PlacementsSection } from "@/sections/PlacementsSection";
import { FooterSection } from "@/sections/FooterSection";
import { PAGE_META, pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata(
    PAGE_META.about.title,
    PAGE_META.about.description,
    "/about",
  );
}

export default function AboutPage() {
  return (
    <main>
      <AboutHeroSection />
      <CEOSpotlightSection />
      <InstigateGrowthSection />
      <QualitySection />
      <GainsSection />
      <PlacementsSection />
      <FooterSection />
    </main>
  );
}
