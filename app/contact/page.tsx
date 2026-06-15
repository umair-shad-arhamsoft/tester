import ContactPage from "@/views/ContactPage";
import { PAGE_META, pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return pageMetadata(
    PAGE_META.contact.title,
    PAGE_META.contact.description,
    "/contact",
  );
}

export default function ContactRoute() {
  return <ContactPage />;
}
