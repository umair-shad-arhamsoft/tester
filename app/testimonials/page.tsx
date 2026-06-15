import { TestimonialsHeroSection } from "@/sections/TestimonialsHeroSection";
import { TestimonialsClientSection } from "@/sections/TestimonialsClientSection";
import { FooterSection } from "@/sections/FooterSection";
import { PAGE_META, pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata(
    PAGE_META.testimonials.title,
    PAGE_META.testimonials.description,
    "/testimonials",
  );
}

export default function TestimonialsPage() {
  return (
    <main>
      <TestimonialsHeroSection />
      <TestimonialsClientSection />
      <FooterSection />
    </main>
  );
}
