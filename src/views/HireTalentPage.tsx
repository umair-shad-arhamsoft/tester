import { FooterSection } from "@/sections/FooterSection";
import { HireTalentHero } from "@/views/hire-talent/HireTalentHero";
import { HiringProcessSection } from "@/views/hire-talent/HiringProcessSection";

export default function HireTalentPage(): JSX.Element {
  return (
    <div className="min-h-screen w-full">
      <HireTalentHero />
      <HiringProcessSection />
      <FooterSection />
    </div>
  );
}
