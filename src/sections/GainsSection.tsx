interface GainCard {
  iconSrc: string;
  iconRotate?: boolean;
  title: string;
  description: string;
}

const GAINS: GainCard[] = [
  {
    iconSrc: "/figmaAssets/gains-minimize-risks.svg",
    iconRotate: true,
    title: "Minimize Risks",
    description:
      "Ensure risk-free hiring with expertly vetted talent, delivering quality, reliability, and performance.",
  },
  {
    iconSrc: "/figmaAssets/gains-boost-efficiency.svg",
    title: "Boost Efficiency",
    description:
      "Streamline hiring and boost productivity with talented candidates.",
  },
  {
    iconSrc: "/figmaAssets/gains-access-talent.svg",
    title: "Access Talent",
    description:
      "Access a diverse range of qualified professionals per your needs.",
  },
  {
    iconSrc: "/figmaAssets/gains-onboard-support.svg",
    title: "Onboard Support",
    description:
      "Simplify onboarding with seamless employee integration support.",
  },
  {
    iconSrc: "/figmaAssets/gains-strengthen-branding.svg",
    title: "Strengthen Branding",
    description:
      "Enhance brand image to attract top talent with our strategies.",
  },
  {
    iconSrc: "/figmaAssets/gains-industry-expertise.svg",
    title: "Industry Expertise",
    description:
      "Leverage our industry insights to hire talent that fits in with your goals.",
  },
];

const GainCard = ({ card }: { card: GainCard }): JSX.Element => (
  <article className="flex flex-col rounded-[16px] border border-[#e5e7eb] bg-white p-[32px]">
    <div className="flex h-[56px] w-[56px] items-center justify-center rounded-[14px] bg-[#e5e7eb]">
      <img
        src={card.iconSrc}
        alt=""
        aria-hidden="true"
        className={`h-[28px] w-[28px]${card.iconRotate ? " rotate-90" : ""}`}
      />
    </div>
    <h3 className="mt-[24px] font-['Inter',sans-serif] text-[20px] font-bold leading-[28px] tracking-[-0.45px] text-[#0a0a0a]">
      {card.title}
    </h3>
    <p className="mt-[8px] font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-[#4a5565]">
      {card.description}
    </p>
  </article>
);

export const GainsSection = (): JSX.Element => (
  <section
    data-testid="section-gains"
    className="w-full bg-white py-[50px] lg:py-[72px] 2xl:py-[120px]"
  >
    <div className="mx-auto w-full max-w-[1228px] px-[12px]">
      <h2
        className="text-center font-['Inter',sans-serif] text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[40px] 2xl:text-[48px] font-medium capitalize tracking-[0.35px] text-[#0a0a0a]"
        style={{ lineHeight: 1 }}
      >
        Gains You Get With Us
      </h2>
      <p className="mx-auto mt-[24px] max-w-[811px] text-center font-['Inter',sans-serif] text-[16px] font-normal leading-[28px] tracking-[-0.44px] text-[#4a5565] sm:text-[18px]">
        The gains you get with us include access to top-tier talent, enhanced
        productivity, and tailored solutions that accelerate your business growth.
      </p>
      <div className="mt-[48px] grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-3">
        {GAINS.map((card) => (
          <GainCard key={card.title} card={card} />
        ))}
      </div>
    </div>
  </section>
);
