import { FooterSection } from "@/sections/FooterSection";
import { ApplicationSection } from "@/views/join-us/ApplicationSection";
import { JoinUsHero } from "@/views/join-us/JoinUsHero";
import { WhyWorkSection } from "@/views/join-us/WhyWorkSection";

export default function JoinUsPage(): JSX.Element {
  return (
    <div className="min-h-screen w-full">
      <JoinUsHero />
      <WhyWorkSection />
      <ApplicationSection />
      <FooterSection />
    </div>
  );
}
