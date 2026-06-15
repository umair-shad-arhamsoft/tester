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

export const AboutHeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-black px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-6">
      <div className="relative mx-auto w-full overflow-hidden rounded-[22px] min-h-auto lg:min-h-[500px] xl:min-h-[580px] 2xl:min-h-[680px]">

        {/* ── Background: dotted world map + dark navy gradient ── */}
        <div className="about-hero-mask pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/figmaAssets/about-hero-bg.png"
            alt=""
            className="h-full w-full object-cover hidden xl:block"
          />
        </div>

        {/* ── Handshake / infinity graphic (right side) ── */}
        <div
          className="pointer-events-none absolute hidden lg:block"
          aria-hidden="true"
          style={{
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            width: "45%",
            maxWidth: 750,
          }}
        >
          <img
            src="/figmaAssets/about-handshake.png"
            alt=""
            className="h-auto w-full object-contain"
          />
        </div>

        {/* ── Nav ── */}
        <SharedHeader menuId="about-mobile-menu" />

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
          {/* Spacer to push content down below nav */}
          <div />

          {/* ── Left column: headline + subtitle + logos ── */}
          <div className="flex max-w-[851px] flex-col gap-6 lg:gap-[28px] ml-0 lg:ml-[15px]">

            {/*
              Headline — Figma node 121:785
              Line 1: "Your Reliable Technology" — Inter Regular, 64px, leading 88px
              Line 2: "Partner" — American Typewriter Light, 96px, leading 100px
            */}
            <h1 className="select-none text-white leading-none">
              <span
                className="block font-['Inter',sans-serif] text-[22px] sm:text-[30px] lg:text-[36px] xl:text-[40px] 2xl:text-[64px] font-normal"
                style={{ lineHeight: 1.375 }}
              >
                Your Reliable Technology
              </span>
              <span
                className="American-font block text-[26px] sm:text-[30px] lg:text-[48px] xl:text-[66px] 2xl:text-[96px]"
              >
                Partner
              </span>
            </h1>

            {/*
              Subtitle — Figma node 121:767
              Inter Italic, 18px, leading 30px, rgba(255,255,255,0.9), max-w ~851px
            */}
            <p
              className="font-['Inter',sans-serif] font-normal italic text-[rgba(255,255,255,0.9)] text-[14px] xl:text-[16px] 2xl:text-[18px] leaing-[26px] 2xl:leading-[30px] max-w-[600px] 2xl:max-w-full"
            >
              We specialize in connecting businesses with top-tier tech talent,
              driving innovation, empowering growth, and creating long-term success.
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
