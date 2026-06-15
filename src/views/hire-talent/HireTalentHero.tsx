import { SharedHeader } from "@/components/SharedHeader";
import { PARTNER_LOGOS } from "./partner-logos";

export const HireTalentHero = (): JSX.Element => (
  <section
    data-testid="section-hire-hero"
    className="w-full bg-black px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-6"
  >
    <div className="relative mx-auto w-full overflow-hidden rounded-[22px] min-h-auto lg:min-h-[500px] xl:min-h-[580px] 2xl:min-h-[680px]">

      <div className="join-hero-mask pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/figmaAssets/join-hero-bg.png"
          alt=""
          className="h-full w-full object-cover hidden xl:block"
        />
      </div>

      <div
        className="pointer-events-none absolute bottom-[0px] right-0 hidden lg:block"
        aria-hidden="true"
        style={{ width: "44%", height: "85%" }}
      >
        <img
          src="/figmaAssets/joinus-hero-photo.png"
          alt=""
          className="absolute bottom-0 right-0 h-full w-full object-contain object-bottom"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 lg:hidden" aria-hidden="true">
        <img
          src="/figmaAssets/hire-hero-handshake.png"
          alt=""
          className="absolute bottom-0 right-0 h-[55%] w-auto object-cover opacity-30"
        />
      </div>

      <SharedHeader menuId="hire-talent-mobile-menu" />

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
        <div />

        <div className="flex max-w-[851px] flex-col gap-6 lg:gap-[28px] ml-0 lg:ml-[15px]">
          <h1 className="select-none text-white leading-none">
            <span
              className="block font-['Inter',sans-serif] text-[22px] sm:text-[30px] lg:text-[36px] xl:text-[40px] 2xl:text-[64px] font-normal"
              style={{ lineHeight: 1.375 }}
            >
              Hire Experts Who Deliver
            </span>
            <span className="American-font block text-[26px] sm:text-[30px] lg:text-[48px] xl:text-[66px] 2xl:text-[96px]">
              Results
            </span>
          </h1>

          <p className="font-['Inter',sans-serif] font-normal italic text-[rgba(255,255,255,0.9)] text-[14px] xl:text-[16px] 2xl:text-[18px] leaing-[26px] 2xl:leading-[30px] max-w-[560px] 2xl:max-w-[737px]">
            Build faster, scale smarter, and achieve your business goals with a
            team committed to quality, innovation, and long-term success.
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
