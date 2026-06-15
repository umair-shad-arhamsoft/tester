import { ArrowUpRight } from "lucide-react";

/* ─── Link data (mapped arrays) ─────────────────────────────── */
interface FooterLink {
  label: string;
  href: string;
}

const socialLinks: FooterLink[] = [
  { label: "Facebook", href: "https://www.facebook.com/offshoreemployee" },
  { label: "Twitter (X)", href: "https://x.com/off_employee" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/offshore-employee" },
];

const sitemapLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Join us", href: "/join-us" },
  { label: "Contact us", href: "/contact" },
];

const legalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "#" },
  { label: "Cookie Policy", href: "#" },
  { label: "Impressum", href: "#" },
  { label: "Terms", href: "#" },
];

/* ─── Reusable link column ──────────────────────────────────── */
const LinkColumn = ({
  heading,
  links,
  external = false,
}: {
  heading: string;
  links: FooterLink[];
  external?: boolean;
}): JSX.Element => (
  <div className="flex flex-col gap-[16px]">
    <p className="font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-[#6a7282]">
      {heading}
    </p>
    <ul className="flex flex-col gap-[8px]">
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            data-testid={`link-footer-${link.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
            className="font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-white transition-colors hover:text-[#BC0000]"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

/* ─── Pre-footer card ───────────────────────────────────────── */
const cardGradient = {
  backgroundImage:
    "linear-gradient(148deg, rgb(30,41,57) 0%, rgb(54,65,83) 100%)",
};

const PreFooterCard = ({
  eyebrow,
  href,
  children,
  className = "",
  testId,
}: {
  eyebrow: string;
  href?: string;
  children: React.ReactNode;
  className?: string;
  testId?: string;
}): JSX.Element => {
  const inner = (
    <>
      <div className="flex items-start justify-between">
        <span className="font-['Inter',sans-serif] text-[14px] font-normal leading-[16px] text-[#99a1af]">
          {eyebrow}
        </span>
        <a href="/contact">
          <ArrowUpRight
            className="size-[16px] text-[#99a1af] hover:text-[#BC0000] transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
            aria-hidden={href ? undefined : "true"}
          />
        </a>
      </div>
      {children}
    </>
  );

  const base = `group relative flex flex-col overflow-hidden rounded-[24px] p-[32px] ${className}`;

  /* When the card itself is navigational (no nested interactive content),
     render the whole card as a link for a proper affordance. */
  if (href) {
    return (
      <a
        href={href}
        data-testid={testId}
        style={cardGradient}
        className={`${base} transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40`}
      >
        {inner}
      </a>
    );
  }

  return (
    <div data-testid={testId} style={cardGradient} className={base}>
      {inner}
    </div>
  );
};

/* ─── Section ───────────────────────────────────────────────── */
export const FooterSection = (): JSX.Element => (
  <footer
    data-testid="section-footer"
    className="w-full pt-[50px] lg:pt-[72px] pb-[48px] 2xl:pt-[100px]"
    style={{
      backgroundImage:
        "linear-gradient(110deg, rgb(30,41,57) 0.5%, rgb(16,24,40) 94%)",
    }}
  >
    <div className="mx-auto flex w-full max-w-[1228px] px-[12px] flex-col gap-[80px]">
      {/* Pre-footer cards */}
      <div className="grid grid-cols-1 gap-[24px]">
        {/* Up Next */}
        {/* <PreFooterCard
          eyebrow="Up Next: Projects"
          href="#"
          testId="card-up-next"
          className="min-h-[306px]"
        >
          <div className="mt-auto flex flex-col gap-[12px] pt-[80px]">
            <h3 className="font-['Inter',sans-serif] text-[24px] font-medium leading-[30px] tracking-[0.07px] text-white">
              Projects &amp; Case Studies
            </h3>
            <p className="font-['Inter',sans-serif] text-[14px] font-normal leading-[18px] text-[#99a1af]">
              From Brands to Websites, our work speaks for itself
            </p>
          </div>
        </PreFooterCard> */}

        {/* Get In Touch */}
        <PreFooterCard
          eyebrow="Get In Touch"
          className="min-h-[306px]"
        >
          <div className="mt-[24px] flex flex-col gap-[12px]">
            <p className="font-['Inter',sans-serif] text-[20px] font-normal leading-[27px] tracking-[-0.31px] text-[#d1d5dc]">
              Let's get to it,
              <br />
              together.
            </p>
            <h3 className="text-[30px] sm:text-[40px] font-light leading-[1] tracking-[-1.24px] text-white xl:text-[52px] 2xl:text-[60px]">
              Start a Project
            </h3>
            <a
              href="/contact"
              data-testid="button-footer-contact"
              className="mt-[12px] px-[30px] py-[12px] max-w-full sm:max-w-[170px] w-full inline-flex items-center justify-center rounded-full border-2 border-white bg-transparent font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-white hover:text-[#101828]"
            >
              Contact us
            </a>
          </div>
        </PreFooterCard>
      </div>

      {/* Footer main */}
      <div className="flex flex-col gap-[48px] lg:flex-row lg:items-start lg:justify-between lg:gap-[40px]">
        {/* Branding + legal */}
        <div className="flex flex-col gap-[40px] lg:w-[373px] lg:gap-[58px]">
          <a href="/" aria-label="Offshore Employee home" className="shrink-0">
            <img
              src="/figmaAssets/image--offshore-employee-.png"
              alt="Offshore Employee"
              className="h-[40px] w-auto object-contain brightness-0 invert"
            />
          </a>
          {/* <ul className="flex flex-wrap gap-x-[24px] gap-y-[8px]">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  data-testid={`link-legal-${link.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  className="font-['Inter',sans-serif] text-[12px] font-normal leading-[16px] text-[#6a7282] transition-colors hover:text-[#99a1af]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul> */}
        </div>

        {/* Link columns */}
        <div className="flex flex-wrap gap-x-[64px] gap-y-[32px] sm:gap-x-[80px]">
          <LinkColumn heading="Socials" links={socialLinks} external />
          <LinkColumn heading="Sitemap" links={sitemapLinks} />
        </div>

        {/* Partner / info */}
        <div className="flex flex-col items-center gap-[16px] lg:w-[373px] lg:items-end">
          <p className="font-['Inter',sans-serif] text-[14px] font-normal leading-[22.75px] tracking-[-0.15px] text-[#99a1af] lg:text-right">
            Offshore Employee is a pioneering IT staffing agency driven by
            expertise and empowered by technology
          </p>
          <div className="w-[131px] h-auto">
            <img
              src="/figmaAssets/trusted-image.png"
              alt="Trusted Partner"
              data-testid="badge-trusted-partner"
              className="h-auto w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  </footer>
);
