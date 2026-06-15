import { ArrowRight } from "lucide-react";

const imgTeam = "/figmaAssets/consult-team.png";
const imgPerson = "/figmaAssets/consult-person.png";

/* ─── Section: Free IT Staffing Consultation CTA ────────────── */
export const ConsultSection = (): JSX.Element => {
  return (
    <section
      data-testid="section-consult"
      className="w-full pt-[72px] pb-[72px] lg:pt-[80px] lg:pb-[80px]"
      style={{
        backgroundImage:
          "linear-gradient(160deg, rgb(250,245,255) 0%, rgb(239,246,255) 50%, rgb(243,232,255) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1228px] px-[12px]">
        {/* White card */}
        <div className="relative overflow-hidden rounded-[24px] bg-white shadow-[0_8px_10px_-6px_rgba(0,0,0,0.1)] lg:h-[456px]">
          {/* Decorative blurred blobs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[80px] top-[84px] hidden size-[256px] rounded-full bg-[#e9d4ff] opacity-30 blur-[64px] lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[300px] top-[116px] hidden size-[256px] rounded-full bg-[#bedbff] opacity-30 blur-[64px] lg:block"
          />

          <div className="relative flex flex-col items-center gap-[40px] px-[15px] py-[30px] sm:px-[40px] sm:py-[40px] lg:px-[56px] lg:py-[56px] lg:flex-row lg:justify-between lg:gap-[48px] lg:p-[64px]">
            {/* Left: text content */}
            <div className="w-full max-w-[560px] text-center lg:text-left">
              <p className="font-['Inter',sans-serif] text-[14px] font-medium leading-[20px] tracking-[-0.15px] text-[#bc0000]">
                Get Consultations
              </p>

              <h2 className="mt-[16px] font-['Inter',sans-serif] font-medium text-[#0a0a0a]">
                <span className="block font-bold uppercase text-[#bc0000] text-[30px] sm:text-[44px] lg:text-[52px] xl:lg:text-[65px] 2xl:text-[80px] leading-normal lg:whitespace-nowrap lg:leading-[60px]">
                  Get A Free IT
                </span>
                <span className="block text-[22px] sm:text-[28px] lg:text-[30px] xl:text-[35px] 2xl:text-[48px] leading-[1.1] lg:leading-[60px]">
                  Staffing Consultation
                </span>
              </h2>

              <p className="mx-auto mt-[16px] max-w-[520px] font-['Inter',sans-serif] text-[14px] xl:text-[16px] 2xl:text-[18px] font-normal leading-[28px] tracking-[-0.44px] text-[#4a5565] lg:mx-0">
                We've 25+ years of experience in IT staffing and offshore
                solutions
              </p>

              <a
                href="/contact"
                data-testid="button-get-consultation"
                className="mt-[24px] group gap-3 px-[19px] py-[12px] w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-[#bc0000] bg-[#bc0000] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#be0202]"
              >
                Get Consultation
                <ArrowRight className="size-[20px]" />
              </a>
            </div>

            {/* Right: image cluster */}
            <div className="relative shrink-0">
              {/* Big circle with gradient ring */}
              <div
                className="relative size-[260px] overflow-hidden rounded-full border-[8px] border-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] sm:size-[320px] 2xl:size-[345px]"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, rgb(255,223,32) 0%, rgb(255,137,4) 100%)",
                }}
              >
                {/* Percentages are vs the 329px content area (345px border-box − 2×8px border), matching Figma's absolute crop */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <img
                    src={imgTeam}
                    alt="IT staffing team collaborating at a table"
                    className="absolute max-w-none"
                    style={{
                      width: "216%",
                      height: "117%",
                      left: "-86%",
                      top: "-10.2%",
                    }}
                  />
                </div>
              </div>

              {/* Small circle (headset person) overlapping top-right */}
              <div className="absolute -right-[3px] -top-[3px] size-[100px] overflow-hidden rounded-full border-[4px] border-white bg-white shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] sm:size-[120px] lg:size-[128px]">
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <img
                    src={imgPerson}
                    alt="IT consultant wearing a headset"
                    className="absolute max-w-none"
                    style={{
                      width: "255%",
                      height: "170%",
                      left: "-7.1%",
                      top: "-16.7%",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
