/* ─── Stats data (modular) ──────────────────────────────────── */
interface Stat {
  value: string;
  label: string;
}

const STATS: Stat[] = [
  { value: "500+", label: "Professionals Placed" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "72hr", label: "Avg. Match Time" },
];

/* ─── Feature data (modular) ────────────────────────────────── */
interface Feature {
  title: string;
  description: string;
}

const FEATURES: Feature[] = [
  {
    title: "Philosophy",
    description: "We drive IT excellence and career growth in a changing market.",
  },
  {
    title: "Our Mission",
    description: "Providing technical services while advancing skilled professionals.",
  },
  {
    title: "Our Values",
    description: "With honesty, we help businesses and people grow.",
  },
];

/* ─── Section ───────────────────────────────────────────────── */
export const QualitySection = (): JSX.Element => {
  return (
    <section
      data-testid="section-quality"
      className="w-full bg-[#f9fafb]"
    >
      <div className="flex flex-col lg:flex-row">
        {/* ── Left: red panel ─────────────────────────────── */}
        <div className="flex w-full flex-col justify-center gap-[40px] bg-[#BC0000] lg:w-2/5 px-[38px] xl:px-[70px] py-[38px] xl:py-[80px] 2xl:px-[100px] 2xl:py-[100px]">
          <h2
            className="text-white"
            style={{ lineHeight: 1.05 }}
          >
            <span
              className="block font-bold text-[30px] sm:text-[38px] lg:text-[44px] xl:text-[50px] 2xl:text-[80px]"
              data-testid="text-quality-heading-bold"
            >
              Delivering
            </span>
            <span
              className="block font-light text-[28px] sm:text-[34px] lg:text-[40px] xl:text-[50px] 2xl:text-[72px]"
              data-testid="text-quality-heading-light"
            >
              <span className="block lg:whitespace-nowrap">Reliable IT</span>
              <span className="block lg:whitespace-nowrap">Hiring Solutions</span>
            </span>
          </h2>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center gap-[15px]">
            {/* <a
              href="#"
              data-testid="button-case-studies"
              className="px-[26px] 2xl:px-[30px] py-[10px] 2xl:py-[12px] max-w-full sm:max-w-[158px] 2xl:max-w-[170px] w-full inline-flex items-center justify-center rounded-full border-2 border-white bg-white font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-[#101828] transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-white"
            >
              Case Studies
            </a> */}
            <a
              href="/contact"
              data-testid="button-contact-us"
              className="px-[26px] 2xl:px-[30px] py-[10px] 2xl:py-[12px] max-w-full sm:max-w-[158px] 2xl:max-w-[170px] w-full inline-flex items-center justify-center rounded-full border-2 border-white bg-transparent font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-white hover:text-[#101828]"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* ── Right: content panel ────────────────────────── */}
        <div className="flex w-full flex-col px-8 py-[64px] sm:px-12 lg:w-3/5 md:px-[30px] xl:px-[40px] md:py-[50px] xl:py-[70px] 2xl:px-[64px] 2xl:py-[100px]">
          <div className="max-w-[790px]">
            {/* Stats */}
            <div className="grid grid-cols-1 gap-[40px] sm:grid-cols-3 sm:gap-[32px]">
              {STATS.map((stat) => (
                <div
                  key={stat.value}
                  data-testid={`stat-${stat.label.toLowerCase().replace(/[\s.]+/g, "-")}`}
                  className="flex flex-col gap-[8px]"
                >
                  <p
                    className="font-light tracking-[0.2637px] text-[#101828] text-[32px] lg:text-[40px] 2xl:text-[60px]"
                    style={{ lineHeight: 1 }}
                  >
                    {stat.value}
                  </p>
                  <p className="font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.1504px] text-[#4a5565]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Intro paragraph */}
            <p className="mt-[48px] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] leading-[26px] tracking-[-0.3125px] text-[#364153]">
              <span className="font-semibold">Offshore Employee</span>
              <span className="font-normal">
                {" "}
                is the IT staffing company rethinking the way we design, build, and
                connect talent. We're bringing high-quality design and technology
                solutions to businesses in sustainable, transparent, and
                growth-driven ways while helping companies build stronger and
                smarter teams worldwide.
              </span>
            </p>

            {/* Divider */}
            <div className="mt-[24px] border-t border-[#cfcfcf]" />

            {/* Features */}
            <div className="mt-[24px] grid grid-cols-1 gap-[24px] sm:grid-cols-3 sm:gap-[24px]">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}
                  className="flex flex-col gap-[8px]"
                >
                  <div className="flex items-center gap-[8px]">
                    <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full bg-[#e5e7eb]">
                      <img
                        src="/figmaAssets/quality-check.svg"
                        alt=""
                        aria-hidden="true"
                        className="size-[16px]"
                      />
                    </span>
                    <h3 className="font-['Inter',sans-serif] text-[14px] font-semibold leading-[20px] tracking-[-0.1504px] text-[#0a0a0a]">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="max-w-[230px] font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] text-[#4a5565]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
