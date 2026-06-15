import type { Metadata } from "next";
import { headers } from "next/headers";

async function getSiteUrl(): Promise<string> {
  const headersList = await headers();
  const host = headersList.get("host");
  if (!host) return "";

  const forwardedProto = headersList.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const protocol =
    forwardedProto ??
    (host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https");

  return `${protocol}://${host}`;
}

export const SITE_NAME = "Offshore Employee";
const SITE_KEYWORDS = [
  "Offshore Employee",
  "Offshore IT Services",
  "offshore it staffing services",
  "Hire Dedicated Offshore Staff",
  "Hire skilled offshore staff",
  "IT outsourcing teams",
  "Offshore IT Staffing Services",
  "Hire Skilled Remote IT Teams",
];

export const PAGE_META = {
  home: {
    title: "Offshore IT Staffing Services | Hire Dedicated Remote IT Teams | Offshore Employee",
    description:
      "Access top offshore IT talent with our offshore IT staffing services. Hire dedicated remote developers, engineers, and IT specialists to scale your team faster while reducing hiring costs.",
  },
  hireTalent: {
    title: "Hire Offshore Developers & IT Teams | Offshore Employee",
    description:
      "Hire offshore developers and dedicated IT teams to scale your business faster. Access pre-vetted talent, reduce hiring costs, and build high-performing remote teams with Offshore Employee.",
  },
  about: {
    title: "Offshore Employee - About Us",
    description:
      "Learn about Offshore Employee, a trusted provider of offshore IT staffing solutions. We help businesses build skilled remote teams with top technology talent worldwide.",
  },
  contact: {
    title: "Offshore Employee - Contact Us",
    description:
      "Contact Offshore Employee to learn more about our offshore IT staffing services. Connect with our team to discuss your hiring needs and build skilled remote IT teams.",
  },
  joinUs: {
    title: "Offshore Employee - Join Us",
    description:
      "Apply to join Offshore Employee and explore career opportunities with our growing team. Work with skilled IT professionals and build your career in offshore staffing.",
  },
  testimonials: {
    title: "Offshore Employee - Testimonials",
    description:
      "Read testimonials from clients and partners who trust Offshore Employee for offshore IT staffing. See how we help businesses build skilled remote IT teams.",
  },
  notFound: {
    title: "Page Not Found",
    description:
      "The page you are looking for could not be found on Offshore Employee.",
  },
} as const;

export async function pageMetadata(
  pageTitle: string,
  description: string = PAGE_META.home.description,
  path: string = "",
): Promise<Metadata> {
  const siteUrl = await getSiteUrl();
  const pageUrl = siteUrl ? `${siteUrl}${path}` : path || undefined;
  return {
    title: pageTitle,
    description,
    keywords: SITE_KEYWORDS,
    robots: { index: true, follow: true },
    openGraph: {
      title: pageTitle,
      description,
      type: "website",
      siteName: SITE_NAME,
      url: pageUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
    },
    alternates: {
      canonical: pageUrl,
    },
  };
}
