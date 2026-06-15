import { SharedHeader } from "@/components/SharedHeader";

const PARTNER_LOGOS = [
  {
    label: "SAVANNAH",
    className: "text-[14px] leading-[20px] 2xl:text-[20px] 2xl:leading-[28px]",
    style: {
      fontFamily: "'Inter', sans-serif",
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
      fontFamily: "'Inter', sans-serif",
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
      fontFamily: "'Inter', sans-serif",
      fontWeight: 400,
      letterSpacing: -0.4395,
      color: "#fff",
      whiteSpace: "nowrap",
    } as React.CSSProperties,
  },
];

export const TestimonialsHeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-black px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-6">
      <div
        className="relative mx-auto w-full overflow-hidden rounded-[22px] min-h-auto lg:min-h-[500px] xl:min-h-[580px] 2xl:min-h-[680px]"
      >
        {/* ── Background ── */}
        <div className="testimonial-hero-mask pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/figmaAssets/testimonials-hero-bg.png"
            alt=""
            className="h-full w-full object-cover hidden xl:block"
          />
        </div>

        {/* ── Hero photo (right side, transparent PNG) ── */}
        <div
          className="pointer-events-none absolute bottom-[0px] right-[-2px] hidden lg:block max-w-[566px]"
          aria-hidden="true"
          style={{ width: "34%", height: "82%" }}
        >
          <img
            src="/figmaAssets/testimonials-hero-photo.png"
            alt=""
            className="absolute bottom-0 right-0 h-full w-full object-contain object-bottom"
          />
        </div>

        {/* ── Nav ── */}
        <SharedHeader menuId="testimonials-mobile-menu" />

        {/* ── Hero body ── */}
        <main
          className="
            relative z-10
            flex flex-col justify-between
            min-h-auto lg:min-h-[400px] xl:min-h-[515px] 2xl:min-h-[600px]
            pt-8 sm:pt-10 md:pt-12 lg:pt-4
            pb-8 sm:pb-10 md:pb-12 lg:pb-[28px]
            max-w-[1593px] mx-auto px-[12px]
          "
        >
          {/* Spacer to push content below nav */}
          <div />

          {/* ── Left column: headline + subtitle + logos ── */}
          <div className="flex max-w-[851px] flex-col gap-6 lg:gap-[28px] ml-0 lg:ml-[15px]">

            {/*
              Headline — Figma node 185:1277
              Line 1: "Hear From Our Trusted" — Inter Regular, 64px, leading 88px
              Line 2: "Partners" — American Typewriter Light, 96px, leading 100px
            */}
            <h1 className="select-none text-white leading-none">
              <span
                className="block font-['Inter',sans-serif] text-[22px] sm:text-[30px] lg:text-[36px] xl:text-[40px] 2xl:text-[64px] font-normal"
                style={{ lineHeight: 1.375 }}
              >
                Hear From Our Trusted
              </span>
              <span
                className="American-font block text-[26px] sm:text-[30px] lg:text-[48px] xl:text-[66px] 2xl:text-[96px]"
              >
                Partners
              </span>
            </h1>

            {/*
              Subtitle — Figma node 185:1275/1276
              Inter Italic, 18px, leading 30px, rgba(255,255,255,0.9)
            */}
            <p
              className="font-['Inter',sans-serif] font-normal italic text-[rgba(255,255,255,0.9)] text-[14px] xl:text-[16px] 2xl:text-[18px] leaing-[26px] 2xl:leading-[30px] max-w-[560px] 2xl:max-w-full"
            >
              Discover how our collaborations with trusted partners have driven
              success, innovation, and lasting impact in every project.
            </p>

            {/* Partner logos (node 1:34) — flex, gap:32px, h:28px */}
            <div className="flex flex-wrap items-center gap-[32px] pt-[20px] xl:pt-[50px]">
              {PARTNER_LOGOS.map((logo) => (
                <div
                  key={logo.label}
                  className={logo.wrapper ?? ""}
                  style={logo.wrapperStyle}
                >
                  <span
                    className={logo.className ?? ""}
                    style={logo.style}
                  >
                    {logo.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </section>
  );
};
