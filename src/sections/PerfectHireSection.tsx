import {
  Code2,
  Cloud,
  Database,
  Shield,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
const itSupportIcon = "/attached_assets/Icon_1780471863685.svg";
const cloudFallback = "/attached_assets/ImageWithFallback_1780473246654.png";


const itSupportTeam = "/figmaAssets/it-support-team.png";

const CloudInfraCard = (): JSX.Element => {
  return (
    <article
      data-testid="card-cloud-infrastructure"
      className="relative flex flex-col overflow-hidden rounded-[24px] p-[15px] sm:p-[32px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_24px_60px_rgba(9,43,112,0.35)] lg:col-start-3 lg:row-span-2 lg:h-full"
      style={{
        backgroundImage:
          "linear-gradient(121.6deg, rgb(65, 92, 135) 0%, rgb(9, 43, 112) 100%)",
        minHeight: "560px",
      }}
    >
      {/* Header */}
      <div className="relative z-10 flex items-center gap-[8px]">
        <span className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-white">
          <Cloud className="size-[16px] text-[#092b70]" strokeWidth={2.25} />
        </span>
        <h3 className="text-[20px] font-semibold leading-[28px] tracking-[-0.4492px] text-white">
          Cloud Infrastructure Services
        </h3>
      </div>

      <div className="relative mt-[20px] sm:mt-[40px] min-h-[calc(100%-100px)]">
        {/* Hire Expert button */}
        <a
          href="/hire-talent"
          data-testid="button-hire-expert"
          className="group absolute top-[21px] left-[16px] right-[16px] sm:right-auto z-10 gap-3 px-[19px] py-[12px] inline-flex items-center justify-center rounded-full border-2 border-white bg-white font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-white"
        >
          <span className="font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-[#101828] group-hover:text-white">
            Hire Expert
          </span>
          <span className="flex size-[24px] items-center justify-center rounded-full bg-[#101828] group-hover:bg-white">
            <ArrowRight className="size-[12px] text-white group-hover:text-[#101828]" />
          </span>
        </a>

        {/* Video media area — the clip's own baked-in button is cropped out
          (negative top offset) so only the real CTA above remains */}
        <div className="relative z-9 flex-1 overflow-hidden rounded-[16px] h-full">
          <video
            data-testid="video-cloud-infrastructure"
            aria-hidden="true"
            className="pointer-events-none w-full h-full object-cover"
            src="/videos/a.mp4"
            poster={cloudFallback}
            autoPlay
            loop
            muted
            playsInline
          />
        </div>

        {/* Cloud Provider Badges (AWS, Azure, GCP) */}
        <div className="absolute z-10 bottom-[32px] left-[16px] flex flex-col gap-[12px]">
          <div className="flex size-[48px] items-center justify-center rounded-full bg-white shadow-md">
            <span className="font-['Inter',sans-serif] text-[11px] font-bold text-black">AWS</span>
          </div>
          <div className="flex size-[48px] items-center justify-center rounded-full bg-white shadow-md">
            <span className="font-['Inter',sans-serif] text-[11px] font-bold text-black">Azure</span>
          </div>
          <div className="flex size-[48px] items-center justify-center rounded-full bg-white shadow-md">
            <span className="font-['Inter',sans-serif] text-[11px] font-bold text-black">GCP</span>
          </div>
        </div>

      </div>
    </article>
  );
};

/* ─── Card header (icon + title) ────────────────────────────── */
const CardHeader = ({
  Icon,
  iconSrc,
  badgeBg,
  iconColor,
  title,
  titleColor,
}: {
  Icon?: LucideIcon;
  iconSrc?: string;
  badgeBg: string;
  iconColor: string;
  title: string;
  titleColor: string;
}): JSX.Element => (
  <div className="flex items-center gap-[8px]">
    <span
      className="flex size-[32px] shrink-0 items-center justify-center rounded-full"
      style={{ backgroundColor: badgeBg }}
    >
      {iconSrc ? (
        <img src={iconSrc} alt="" aria-hidden="true" className="size-[16px]" />
      ) : Icon ? (
        <Icon className="size-[16px]" style={{ color: iconColor }} strokeWidth={2.25} />
      ) : null}
    </span>
    <h3
      className="text-[20px] font-semibold leading-[28px] tracking-[-0.4492px]"
      style={{ color: titleColor }}
    >
      {title}
    </h3>
  </div>
);

/* ─── Section ───────────────────────────────────────────────── */
export const PerfectHireSection = (): JSX.Element => {
  return (
    <section
      data-testid="section-perfect-hire"
      className="w-full bg-white py-[50px] lg:py-[72px] 2xl:py-[120px]"
    >
      <div className="mx-auto w-full max-w-[1228px] px-[12px]">
        {/* Heading */}
        <h2
          className="text-center text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[40px] 2xl:text-[48px] font-['Inter',sans-serif] font-medium capitalize tracking-[0.3516px] text-[#0a0a0a]"
          style={{ lineHeight: 1.1 }}
        >
          Find your perfect hire in seconds
        </h2>
        <p className="mx-auto mt-[16px] max-w-[672px] text-center font-['Inter',sans-serif] text-[14px] xl:text-[16px] 2xl:text-[18px] font-normal leading-[28px] tracking-[-0.4395px] text-[#4a5565]">
          Browse our specialized IT staffing services and find the right talent
          for your needs
        </p>

        {/* Bento grid */}
        <div className="mt-[48px] grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {/* 1. Software Development (yellow) */}
          <article
            data-testid="card-software-development"
            className="group flex flex-col justify-between rounded-[24px] p-[15px] sm:p-[32px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_20px_40px_rgba(240,177,0,0.30)] lg:min-h-[304px]"
            style={{
              backgroundImage:
                "linear-gradient(142deg, rgb(255, 223, 32) 0%, rgb(253, 199, 0) 100%)",
            }}
          >
            <CardHeader
              Icon={Code2}
              badgeBg="#f0b100"
              iconColor="#ffffff"
              title="Software Development"
              titleColor="#101828"
            />
            <div className="mt-[24px]">
              <p className="font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-normal leading-[24px] tracking-[-0.3125px] text-[#1e2939]">
                Full-stack developers, frontend/backend specialists
              </p>
              <a
                href="/hire-talent"
                data-testid="button-hire-developers"
                className="mt-[16px] px-[30px] py-[12px] w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-[#101828] bg-[#101828] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#101828]"
              >
                Hire Developers
              </a>
            </div>
          </article>

          {/* 2. IT Support & Services (blue) */}
          <article
            data-testid="card-it-support"
            className="group flex flex-col overflow-hidden rounded-[24px] p-[15px] sm:p-[32px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_20px_40px_rgba(81,162,255,0.30)] lg:min-h-[304px]"
            style={{
              backgroundImage:
                "linear-gradient(142deg, rgb(219, 234, 254) 0%, rgb(190, 219, 255) 100%)",
            }}
          >
            <CardHeader
              iconSrc={itSupportIcon}
              badgeBg="#51a2ff"
              iconColor="#ffffff"
              title="IT Support & Services"
              titleColor="#101828"
            />
            <div className="relative mt-[24px] h-[192px] w-full overflow-hidden rounded-[16px]">
              <img
                src={itSupportTeam}
                alt="IT support team collaborating"
                className="h-full w-full object-cover"
                style={{ objectPosition: "center 30%" }}
              />
              <a href="/hire-talent" className="cursor-pointer absolute bottom-[12px] right-[12px] flex size-[40px] items-center justify-center rounded-full border-2 border-[#101828] bg-[#101828] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-white hover:text-[#101828]">
                <ArrowRight className="size-[16px]" />
              </a>
            </div>
          </article>

          {/* 3. Cloud Infrastructure (deep blue, animated, spans 2 rows) */}
          <CloudInfraCard />

          {/* 4. Data Analytics (purple) */}
          <article
            data-testid="card-data-analytics"
            className="group flex flex-col justify-between rounded-[24px] p-[15px] sm:p-[32px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_20px_40px_rgba(144,126,159,0.35)] lg:min-h-[304px]"
            style={{
              backgroundImage:
                "linear-gradient(142deg, rgb(208, 192, 224) 0%, rgb(166, 152, 178) 100%)",
            }}
          >
            <CardHeader
              Icon={Database}
              badgeBg="#907e9f"
              iconColor="#ffffff"
              title="Data Analytics"
              titleColor="#101828"
            />
            {/* Data Scientists sub-card */}
            <div className="mt-[24px] rounded-[16px] bg-white p-[24px] shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
              <div className="flex items-center gap-[12px]">
                <span className="flex size-[48px] shrink-0 items-center justify-center rounded-full bg-[#e9d4ff]">
                  <Database className="size-[24px] text-[#9333ea]" strokeWidth={2} />
                </span>
                <div className="flex flex-col">
                  <p className="font-['Inter',sans-serif] text-[14px] font-semibold leading-[20px] tracking-[-0.1504px] text-[#101828]">
                    Data Scientists
                  </p>
                  <p className="font-['Inter',sans-serif] text-[12px] font-normal leading-[16px] text-[#4a5565]">
                    Machine Learning &amp; BI
                  </p>
                </div>
              </div>
              <a
                href="/hire-talent"
                data-testid="link-hire-experts-data"
                className="mt-[16px] inline-flex items-center gap-[4px] font-['Inter',sans-serif] text-[14px] font-medium tracking-[-0.1504px] text-[#765390]"
              >
                Hire Experts <ArrowRight className="size-[14px]" />
              </a>
            </div>
          </article>

          {/* 5. Cybersecurity (red) */}
          <article
            data-testid="card-cybersecurity"
            className="flex flex-col justify-between rounded-[24px] p-[15px] sm:p-[32px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_20px_40px_rgba(188,0,0,0.30)] lg:min-h-[304px]"
            style={{
              backgroundImage:
                "linear-gradient(142deg, rgb(238, 90, 62) 0%, rgb(188, 0, 0) 100%)",
            }}
          >
            <CardHeader
              Icon={Shield}
              badgeBg="#a50000"
              iconColor="#ffffff"
              title="Cybersecurity"
              titleColor="#ffffff"
            />
            <div className="mt-[24px] flex flex-col gap-[16px]">
              <p className="font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-normal leading-[24px] tracking-[-0.3125px] text-white">
                Trusted security experts for protecting your infrastructure
              </p>
              <div className="flex justify-end">
                <a
                  href="/hire-talent"
                  data-testid="button-get-expert"
                  className="group gap-3 px-[19px] py-[12px] w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-white bg-white font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#be0202]"
                >
                  <span className="font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-[#101828] group-hover:text-white">
                    Get Expert
                  </span>
                  <span className="flex size-[24px] items-center justify-center rounded-full bg-[#be0202] group-hover:bg-white">
                    <ArrowRight className="size-[12px] text-white group-hover:text-[#be0202]" />
                  </span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
