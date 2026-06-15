import Image from "next/image";
import { SharedHeader } from "@/components/SharedHeader";
import Link from "next/link";

const PARTNER_LOGOS = [
  {
    label: "SAVANNAH",
    className: "text-[14px] leading-[20px] 2xl:text-[20px] 2xl:leading-[28px]",
    style: {
      fontWeight: 700,
      letterSpacing: -0.4492,
      color: "#fff",
      whiteSpace: "nowrap",
    } as React.CSSProperties,
  },
  {
    label: "Hive",
    className: "text-[14px] leading-[20px] 2xl:text-[20px] 2xl:leading-[28px]",
    style: {
      fontFamily: "Georgia, 'Times New Roman', serif",
      fontStyle: "italic",
      color: "#fff",
      whiteSpace: "nowrap",
    } as React.CSSProperties,
  },
  {
    label: "MILANO",
    className: "text-[14px] leading-[20px]",
    style: {
      fontWeight: 700,
      letterSpacing: -0.1504,
      color: "#000",
      whiteSpace: "nowrap",
    } as React.CSSProperties,
    wrapper: "bg-white",
    wrapperStyle: { paddingLeft: 12, paddingTop: 4, paddingBottom: 4, paddingRight: 12 } as React.CSSProperties,
  },
  {
    label: "◐ luminous",
    className: "text-[14px] leading-[20px] 2xl:text-[18px] 2xl:leading-[28px]",
    style: {
      fontWeight: 400,
      letterSpacing: -0.4395,
      color: "#fff",
      whiteSpace: "nowrap",
    } as React.CSSProperties,
  },
];

const SERVICE_BADGES = [
  { label: "CTO Services", top: 51.87, right: 0 },
  { label: "Data & Analytics", top: 96.99, right: 126 },
  { label: "Cybersecurity", top: 96.99, right: 0 },
  { label: "Software Development", top: 141.25, right: 335 },
  { label: "IT Support & Services", top: 141.25, right: 163 },
  { label: "Cloud Infrastructure", top: 141.25, right: 0 },
];

/* ─── Component ─────────────────────────────────────────────── */
export const HeroSection = (): JSX.Element => {
  return (
    <section className="main-hero-section w-full bg-black px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-6">
      {/* ── Outer card ─────────────────────────────────────────── */}
      <div className="relative mx-auto w-full overflow-hidden rounded-[22px] max-lg:flex max-lg:min-h-0 max-lg:flex-col min-h-[560px] lg:min-h-[650px] xl:min-h-[680px] 2xl:min-h-[815px]">

        <div className="hero-mask pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
          <Image
            src="/figmaAssets/hero-photo.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_center] lg:object-center"
          />
        </div>

        {/* ══════════════════════════════════════════════════════
            NAV  (node 121:724)
        ══════════════════════════════════════════════════════ */}
        <SharedHeader menuId="hero-mobile-menu" />

        {/* ══════════════════════════════════════════════════════
            CONTAINER / HERO BODY (node 1:19)
        ══════════════════════════════════════════════════════ */}
        <main
          className="
            relative z-10 flex flex-col
            max-lg:min-h-[520px]
            md:max-lg:min-h-[620px]
            min-h-[460px] 
            lg:min-h-[590px] lg:flex-row lg:items-end lg:justify-between
            pb-8 pt-8 md:pb-20 md:pt-20 lg:pb-[20px] lg:pt-0
            xl:min-h-[625px] 2xl:min-h-[820px]
            max-w-[1593px] mx-auto px-0 lg:px-[12px]
          "
        >
          {/* ── Left column: headline + subtitle + CTAs + logos ── */}
          <div className="flex max-w-[1047px] flex-col gap-6 max-lg:w-full max-lg:gap-5 lg:gap-[28px] ml-0 lg:ml-[15px]">

            {/*
              Mobile / tablet: portrait underlaps copy; CTAs anchored at bottom on tablet.
            */}
            <div className="relative max-lg:-mx-[12px] max-lg:w-[calc(100%+24px)] shrink-0 lg:mx-0 lg:w-full">
              <div className="relative w-full">

                <div className="relative z-10 flex max-lg:flex-col max-lg:justify-between max-lg:px-5 max-lg:py-4 md:px-4 md:max-lg:py-6 lg:block lg:px-0 lg:py-0">
                  <div className="pb-[12px] sm:pb-[200px] lg:pb-0">
                    <h1 className="select-none text-white leading-none">
                      <span
                        className="font-['Inter',sans-serif] block font-normal text-[24px] md:text-[65px] 2xl:text-[90px]"
                        style={{ lineHeight: 0.978 }}
                      >
                        <span className="lg:hidden">
                          <span className="block whitespace-nowrap">Your Partner in</span>
                          <span className="block">Staffing</span>
                        </span>
                        <span className="hidden lg:inline">Your Partner in Staffing</span>
                      </span>
                      <span
                        className="American-font block text-[32px] md:text-[78px] xl:text-[80px] 2xl:text-[140px]"
                        style={{ lineHeight: 0.92 }}
                      >
                        Solutions
                      </span>
                    </h1>
                    <p
                      className="relative z-10 mt-2 w-[61%] font-sans italic text-[rgba(255,255,255,0.9)] text-[12px] sm:text-[20px] lg:text-[16px] 2xl:text-[18px] leading-[22px] sm:mt-3 sm:w-[220px] sm:leading-[24px] md:max-lg:mt-4 md:max-lg:w-[min(380px,52%)] md:max-lg:leading-[26px] lg:mt-0 lg:w-auto  lg:leading-[26px] 2xl:leading-[30px] lg:max-w-[545px] xl:max-w-[637px] 2xl:max-w-[918px]"
                    >
                      Elevate your team with our specialized IT recruitment solutions
                      designed to connect you with skilled professionals who drive
                      innovation and business growth.
                    </p>
                  </div>

                  {/* Mobile / tablet CTAs — full-width stack at bottom of hero */}
                  <div className="mt-5 flex w-full flex-col gap-3 md:max-lg:mt-0 lg:hidden">
                    <a
                      href="/hire-talent"
                      data-testid="button-hire-talent-hero"
                      className="inline-flex w-full items-center justify-center rounded-full border-2 border-white bg-white px-[26px] py-[12px] text-[14px] font-medium tracking-[-0.3125px] text-[#101828] transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-white md:max-lg:py-[14px] md:max-lg:text-[15px]"
                    >
                      Hire Talent
                    </a>
                    <Link
                      href="/contact"
                      data-testid="button-contact-us"
                      className="inline-flex w-full items-center justify-center rounded-full border border-white bg-transparent px-[26px] py-[12px] text-[14px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-white hover:text-[#101828] md:max-lg:py-[14px] md:max-lg:text-[15px]"
                    >
                      Contact us
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop / desktop CTAs */}
            <div className="hidden flex-wrap items-center gap-4 lg:flex lg:gap-[16px]">
              <a
                href="/hire-talent"
                data-testid="button-hire-talent-hero"
                className="inline-flex w-full max-w-full items-center justify-center rounded-full border-2 border-white bg-white px-[26px] py-[10px] text-[14px] font-medium tracking-[-0.3125px] text-[#101828] transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-white sm:max-w-[158px] 2xl:max-w-[170px] 2xl:px-[30px] 2xl:py-[12px] 2xl:text-[16px]"
              >
                Hire Talent
              </a>
              <Link
                href="/contact"
                data-testid="button-contact-us"
                className="inline-flex w-full max-w-full items-center justify-center rounded-full border-2 border-white bg-transparent px-[26px] py-[10px] text-[14px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-white hover:text-[#101828] sm:max-w-[158px] 2xl:max-w-[170px] 2xl:px-[30px] 2xl:py-[12px] 2xl:text-[16px]"
              >
                Contact us
              </Link>
            </div>

            {/* Partner logos — mobile: 2-row grid; tablet: single row; laptop: horizontal row */}
            <div className="w-full rounded-2xl bg-[#1e2022] px-5 py-5 sm:px-6 sm:py-6 lg:hidden">
              <div className="grid grid-cols-3 items-center gap-x-4 gap-y-4 sm:gap-x-6 md:flex md:flex-row md:items-center md:justify-between md:gap-x-6 md:gap-y-0">
                {PARTNER_LOGOS.map((logo, index) => (
                  <div
                    key={logo.label}
                    className={[
                      index === 0 && "justify-self-start",
                      index === 1 && "justify-self-center",
                      index === 2 && "justify-self-end",
                      index === 3 && "justify-self-start",
                      "shrink-0 md:justify-self-auto",
                      logo.wrapper,
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={logo.wrapperStyle}
                  >
                    <span
                      className="text-[15px] leading-[22px] sm:text-[16px] sm:leading-[24px]"
                      style={logo.style}
                    >
                      {logo.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden flex-wrap items-center gap-[32px] pt-[50px] lg:flex">
              {PARTNER_LOGOS.map((logo) => (
                <div
                  key={logo.label}
                  className={logo.wrapper ?? ""}
                  style={logo.wrapperStyle}
                >
                  <span className={logo.className ?? ""} style={logo.style}>
                    {logo.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right column: service-category badge cloud ─────── */}
          <div
            className="absolute hidden shrink-0 lg:block bottom-[27px] xl:bottom-[30px] right-[12px] xl:right-[55px]"
            style={{ width: 591, height: 177 }}
            aria-label="Service categories"
          >
            {SERVICE_BADGES.map((badge) => (
              <span
                key={badge.label}
                className="absolute inline-flex items-center rounded-full bg-transparent text-white whitespace-nowrap transition-colors duration-200 hover:border-white/60 hover:bg-white/10"
                style={{
                  top: badge.top,
                  right: badge.right,
                  border: "1.702px solid rgba(255,255,255,0.3)",
                  height: 35.751,
                  padding: "0 19.58px",
                  fontSize: 11,
                  fontWeight: 400,
                  lineHeight: "17.024px",
                  letterSpacing: -0.128,
                }}
              >
                {badge.label}
              </span>
            ))}
          </div>

          {/* Mobile / tablet: flex-wrap badges below logos */}
          <div className="mt-4 flex flex-wrap gap-2 md:max-lg:mt-5 lg:hidden">
            {SERVICE_BADGES.map((badge) => (
              <span
                key={`m-${badge.label}`}
                className="inline-flex items-center rounded-full bg-transparent px-4 py-[7px] text-[11px] font-normal leading-[17px] tracking-[-0.13px] text-white"
                style={{ border: "1.7px solid rgba(255,255,255,0.3)" }}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </main>
      </div>
    </section>
  );
};
