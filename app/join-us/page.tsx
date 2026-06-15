import JoinUsPage from "@/views/JoinUsPage";
import { PAGE_META, pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata(
    PAGE_META.joinUs.title,
    PAGE_META.joinUs.description,
    "/join-us",
  );
}

export default function JoinUsRoute() {
  return <JoinUsPage />;
}
