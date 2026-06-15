import HireTalentPage from "@/views/HireTalentPage";
import { PAGE_META, pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata(
    PAGE_META.hireTalent.title,
    PAGE_META.hireTalent.description,
    "/hire-talent",
  );
}

export default function HireTalentRoute() {
  return <HireTalentPage />;
}
