import Image from "next/image";
import { HiringProcessForm } from "./HiringProcessForm";

export const HiringProcessSection = (): JSX.Element => (
  <section
    id="hiring-section"
    data-testid="section-hiring-process"
    className="w-full bg-white py-[50px] lg:py-[72px] 2xl:py-[120px]"
  >
    <div className="mx-auto w-full max-w-[1228px] px-[12px]">
      <div className="mb-[48px] flex flex-col items-center gap-[12px] text-center">
        <div className="flex items-center gap-[8px]">
          <Image
            src="/figmaAssets/hire-process-icon.svg"
            alt=""
            aria-hidden
            width={16}
            height={16}
            className="h-[16px] w-[16px]"
          />
          <span
            data-testid="eyebrow-hiring-process"
            className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#1761ce]"
            style={{ letterSpacing: -0.1504 }}
          >
            OUR HIRING PROCESS
          </span>
        </div>

        <h2
          data-testid="heading-hiring-process"
          className="font-['Inter',sans-serif] text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[40px] 2xl:text-[48px] font-medium text-[#101828]"
          style={{ lineHeight: 1.1, letterSpacing: 0.3516 }}
        >
          Start Your Hiring Journey
        </h2>

        <p className="max-w-[672px] font-['Inter',sans-serif] font-normal text-[#4a5565] text-[14px] xl:text-[16px] 2xl:text-[18px] leading-[28px]">
          Complete our simple 5-step process to find the perfect talent for
          your team
        </p>
      </div>

      <HiringProcessForm />
    </div>
  </section>
);
