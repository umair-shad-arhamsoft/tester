interface GrowthFeature {
  iconSrc: string;
  iconBg: string;
  title: string;
  description: string;
}

const FEATURES: GrowthFeature[] = [
  {
    iconSrc: "/figmaAssets/growth-certified-icon.svg",
    iconBg: "#fcf4ee",
    title: "Certified Excellence",
    description:
      "Industry-certified professionals equipped with the latest skills & guaranteed to perform well in their roles. They bring expertise and a results-driven approach to every project.",
  },
  {
    iconSrc: "/figmaAssets/growth-quality-icon.svg",
    iconBg: "#f4eaea",
    title: "Quality Placements",
    description:
      "From sourcing the right candidate to final placement, we minimize remote hiring risks and ensure a seamless process, delivering top talent that aligns with your business needs.",
  },
  {
    iconSrc: "/figmaAssets/growth-global-icon.svg",
    iconBg: "#e8f1fc",
    title: "Global Reach",
    description:
      "Providing IT staffing services across multiple countries and regions worldwide, connecting top talent with companies to drive innovation and success.",
  },
];

const FeatureRow = ({ feature }: { feature: GrowthFeature }): JSX.Element => (
  <div className="flex flex-col sm:flex-row items-start gap-[14px] sm:gap-[24px] rounded-[14px] border border-[#e5e7eb] bg-white px-[15px] sm:px-[24px] xl:px-[32px] py-[16px] xl:py-[24px]">
    <div
      className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-[4px]"
      style={{ backgroundColor: feature.iconBg }}
    >
      <img
        src={feature.iconSrc}
        alt=""
        aria-hidden="true"
        className="h-[40px] w-[40px]"
      />
    </div>
    <div className="min-w-0">
      <p className="font-['Inter',sans-serif] text-[16px] font-semibold leading-[24px] tracking-[-0.3125px] text-[#0a0a0a]">
        {feature.title}
      </p>
      <p className="mt-[8px] font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-[#4a5565]">
        {feature.description}
      </p>
    </div>
  </div>
);

export const InstigateGrowthSection = (): JSX.Element => (
  <section
    data-testid="section-instigate-growth"
    className="w-full py-[50px] lg:py-[70px] 2xl:py-[80px]"
    style={{
      backgroundImage:
        "linear-gradient(155.24deg, rgb(250, 245, 255) 0%, rgb(239, 246, 255) 50%, rgb(243, 232, 255) 100%)",
    }}
  >
    <div className="mx-auto w-full max-w-[1228px] px-[12px]">
      <h2 className="text-center font-['Inter',sans-serif] text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[40px] 2xl:text-[48px] font-medium capitalize tracking-[0.35px] text-[#0a0a0a]"
        style={{ lineHeight: 1 }}
      >
        We Instigate Growth.
      </h2>
      <p className="mx-auto mt-[24px] max-w-[811px] text-center font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-normal leading-[28px] tracking-[-0.44px] text-[#4a5565] sm:text-[18px]">
        We connect businesses with innovative tech talent to drive growth
        opportunities, earning us recognition for our impact.
      </p>

      {/* Main content card */}
      <div className="mt-[29px] overflow-hidden rounded-[24px] bg-white">
        <div className="flex flex-col gap-[32px] p-[14px] sm:p-[29px] lg:flex-row">
          {/* Left: landscape photo + badge */}
          <div className="relative lg:w-[326px] lg:shrink-0">
            <div className="relative h-[260px] overflow-hidden rounded-[12px] lg:h-[410px]">
              <img
                src="/figmaAssets/growth-landscape-bg.jpg"
                alt="Person standing triumphantly on a mountaintop"
                className="h-full w-full object-cover"
                style={{ objectPosition: "center 20%" }}
              />
            </div>
            {/* 10 Years Experience badge — overlaps the top-right corner */}
            <div className="absolute right-[-30px] top-[-30px] z-10 flex h-[114px] w-[125px] items-center justify-center">
              <div style={{ transform: "rotate(15.17deg)", filter: "drop-shadow(0px 8px 4px rgba(0,0,0,0.18))" }}>
                <img
                  src="/figmaAssets/growth-landscape.png"
                  alt="10 Years Experience"
                  className="h-[90px] w-[105px] object-contain"
                />
              </div>
            </div>
          </div>

          {/* Right: feature rows */}
          <div className="flex flex-1 flex-col gap-[16px]">
            {FEATURES.map((feature) => (
              <FeatureRow key={feature.title} feature={feature} />
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
