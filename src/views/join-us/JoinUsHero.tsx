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

export const JoinUsHero = (): JSX.Element => (
  <section
    data-testid="section-join-hero"
    className="w-full bg-black px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-6"
  >
    <div className="relative mx-auto w-full overflow-hidden rounded-[22px] min-h-auto lg:min-h-[500px] xl:min-h-[580px] 2xl:min-h-[680px]">

      <div className="hire-hero-mask pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/figmaAssets/hire-hero-bg.png"
          alt=""
          className="h-full w-full object-cover hidden xl:block"
          style={{ opacity: 0.75 }}
        />
      </div>

      <div
        className="pointer-events-none absolute bottom-[12px] right-0 hidden lg:block"
        aria-hidden="true"
        style={{ width: "45%", height: "84%" }}
      >
        <img
          src="/figmaAssets/hire-hero-handshake.png"
          alt=""
          className="absolute bottom-0 right-0 h-full w-full object-contain object-bottom"
        />
      </div>

      <SharedHeader menuId="join-us-mobile-menu" />

      <main
        className="
            relative z-0
            flex flex-col justify-between
            min-h-auto lg:min-h-[400px] xl:min-h-[515px] 2xl:min-h-[600px]
            pt-8 sm:pt-10 md:pt-12 lg:pt-4
            pb-8 sm:pb-10 md:pb-12 lg:pb-[28px]
            max-w-[1593px] mx-auto px-[12px]
        "
      >
        <div />

        <div className="flex max-w-[851px] flex-col gap-4 lg:gap-[28px] ml-0 lg:ml-[15px]">
          <h1
            data-testid="heading-join-hero"
            className="select-none text-white leading-none"
          >
            <span
              className="block font-['Inter',sans-serif] text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[42px] 2xl:text-[64px] font-normal"
              style={{ lineHeight: 1.03 }}
            >
              Join Our Growing
            </span>
            <span className="American-font block text-[30px] sm:text-[38px] lg:text-[48px] xl:text-[70px] 2xl:text-[96px]">
              Team
            </span>
          </h1>

          <p className="font-['Inter',sans-serif] font-normal italic text-[rgba(255,255,255,0.9)] text-[14px] xl:text-[16px] 2xl:text-[18px] leaing-[26px] 2xl:leading-[30px] max-w-[560px] 2xl:max-w-[737px]">
            Be part of a forward-thinking team that empowers businesses with top
            IT talent. We value collaboration, innovation, and people who love
            what they do.
          </p>

          <div className="flex flex-wrap items-center gap-[32px] pt-[20px] xl:pt-[50px]">
            {PARTNER_LOGOS.map((logo) => (
              <div key={logo.label} className={logo.wrapper ?? ""} style={logo.wrapperStyle}>
                <span className={logo.className ?? ""} style={logo.style}>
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
