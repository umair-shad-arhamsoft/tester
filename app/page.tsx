import dynamic from "next/dynamic";
import { HeroSection } from "@/sections/HeroSection";
import { QualitySection } from "@/sections/QualitySection";
import { EdgeSection } from "@/sections/EdgeSection";
import { PerfectHireSection } from "@/sections/PerfectHireSection";
import { ConsultSection } from "@/sections/ConsultSection";
import { FooterSection } from "@/sections/FooterSection";
import { PAGE_META, pageMetadata } from "@/lib/metadata";

const SpecialtiesSection = dynamic(
  () => import("@/sections/SpecialtiesSection").then((m) => ({ default: m.SpecialtiesSection })),
);

const FaqSection = dynamic(
  () => import("@/sections/FaqSection").then((m) => ({ default: m.FaqSection })),
);

const TestimonialsSection = dynamic(
  () => import("@/sections/TestimonialsSection").then((m) => ({ default: m.TestimonialsSection })),
);

export async function generateMetadata() {
  return pageMetadata(
    PAGE_META.home.title,
    PAGE_META.home.description,
    "/",
  );
}

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <EdgeSection />
      <QualitySection />
      <PerfectHireSection />
      <SpecialtiesSection />
      <ConsultSection />
      <FaqSection />
      <TestimonialsSection />
      <FooterSection />
    </main>
  );
}
