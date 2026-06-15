import { faFacebookF, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

/* ─── Hero Card (top-left) ───────────────────────────────── */
const HeroCard = (): JSX.Element => (
  <div className="relative flex min-h-[280px] flex-col justify-between rounded-[24px] bg-[#f9fafb] p-[32px] lg:min-h-[438px] lg:flex-[3] lg:p-[48px]">
    <h2
      className="font-['Inter',sans-serif] tracking-[0.123px] text-[#0a0a0a]"
      style={{ lineHeight: 1.14 }}
    >
      <span className="block font-light text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[55px] 2xl:text-[70px]">
        Discover your
      </span>
      <span
        className="block font-bold text-[#bc0000] text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[62px] 2xl:text-[80px]"
      >
        99% effective
      </span>
      <span className="block font-light text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[55px] 2xl:text-[70px]">
        IT staffing
      </span>
    </h2>
    <div className="mt-1 sm:mt-[32px]">
      <Link
        href="/contact"
        className="group mt-[16px] px-[30px] py-[12px] gap-3 w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-[#101828] bg-[#101828] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#101828]"
      >
        Contact us
        <FontAwesomeIcon
          icon={faArrowRight}
          className="h-[16px] w-[16px] text-white group-hover:text-[#101828]"
          aria-hidden="true"
        />
      </Link>
    </div>
  </div>
);

/* ─── Portrait Card (top-right) ──────────────────────────── */
const PortraitCard = (): JSX.Element => (
  <div className="relative p-[15px] md:p-[32px] h-[280px] sm:h-auto min-h-auto sm:min-h-[280px] overflow-hidden rounded-[24px] bg-[#f1f1f1] lg:min-h-[438px] lg:flex-[2]">
    <img
      src="/figmaAssets/ceo-portrait.png"
      alt="Muhammad Arham Irfan, CEO of Offshore Employee"
      className="h-full w-full object-cover object-top rounded-[16px]"
    />
    <div className="absolute right-[20px] md:right-[55px] top-[20px] md:top-[12px] rounded-full bg-white px-[14px] py-[7px] shadow-sm">
      <span className="font-['Inter',sans-serif] text-[12px] font-normal leading-[16px] text-[#0a0a0a]">
        Muhammad Arham Irfan
      </span>
    </div>
  </div>
);

/* ─── Key Benefits Card (bottom-left, red gradient) ─────── */
const KeyBenefitsCard = (): JSX.Element => (
  <div
    className="relative flex min-h-[220px] flex-1 overflow-hidden rounded-[24px] p-[32px]"
    style={{
      backgroundImage:
        "linear-gradient(147.5deg, rgb(238, 90, 62) 0%, rgb(188, 0, 0) 100%)",
    }}
  >
    <div className="flex flex-col">
      <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-white">
        <img
          src="/figmaAssets/ceo-benefits-icon.svg"
          alt=""
          aria-hidden="true"
          className="h-[24px] w-[24px]"
        />
      </div>
      <h3 className="mt-[18px] font-['Inter',sans-serif] text-[24px] font-bold leading-[32px] tracking-[0.07px] text-white">
        Key Benefits
      </h3>
      <ul className="mt-[10px] space-y-[8px]">
        {[
          "Relocation Support for a smoother transition",
          "Flexible Working Arrangements for work-life balance",
        ].map((item) => (
          <li
            key={item}
            className="flex items-start gap-[6px] font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-white"
          >
            <span className="mt-[7px] h-[4px] w-[4px] shrink-0 rounded-full bg-white opacity-90" />
            {item}
          </li>
        ))}
      </ul>
    </div>
    <span
      aria-hidden="true"
      className="pointer-events-none absolute right-[20px] top-[16px] select-none font-['Inter',sans-serif] text-[106px] font-bold leading-none tracking-[0.37px] text-white/[0.17]"
    >
      ?
    </span>
  </div>
);

/* ─── About Card (bottom-center, white) ──────────────────── */
const AboutCard = (): JSX.Element => (
  <div className="flex min-h-[220px] flex-1 flex-col rounded-[24px] border-2 border-[#f3f4f6] bg-white p-[32px]">
    <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#f3f4f6]">
      <img
        src="/figmaAssets/ceo-about-icon.svg"
        alt=""
        aria-hidden="true"
        className="h-full w-full"
      />
    </div>
    <h3 className="mt-[16px] font-['Inter',sans-serif] text-[20px] font-bold leading-[28px] tracking-[-0.45px] text-[#0a0a0a]">
      About Arham Irfan
    </h3>
    <p className="mt-[10px] font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-[#4a5565]">
      Muhammad Arham Irfan leads our company with vision and expertise, driving
      innovation and success. His mission is to empower communities through
      innovation.
    </p>
  </div>
);

/* ─── Contact CEO Card (bottom-right, yellow gradient) ───── */
const ContactCEOCard = (): JSX.Element => (
  <div
    className="relative flex min-h-[220px] flex-1 flex-col overflow-hidden rounded-[24px] p-[32px]"
    style={{
      backgroundImage:
        "linear-gradient(147.5deg, rgb(255, 223, 32) 0%, rgb(253, 199, 0) 100%)",
    }}
  >
    <div className="flex flex-col sm:flex-row items-center justify-between">
      <h3 className="font-['Inter',sans-serif] text-[20px] font-bold leading-[28px] tracking-[-0.45px] text-[#0a0a0a]">
        Contact with CEO
      </h3>
      <div className="flex items-center gap-[8px]">
        <a
          href="https://www.facebook.com/arham.irfan.9849"
          target="_blank"
          aria-label="Facebook"
          className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#1e2939] transition-opacity hover:bg-[#3b5998]"
        >
          <FontAwesomeIcon icon={faFacebookF} className="h-[14px] w-[14px] text-white" aria-hidden="true" />
        </a>
        <a
          href="https://www.linkedin.com/in/muhammadarhamirfan"
          target="_blank"
          aria-label="LinkedIn"
          className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#1e2939] transition-opacity hover:bg-[#0a66c2]"
        >
          <FontAwesomeIcon icon={faLinkedinIn} className="h-[14px] w-[14px] text-white" aria-hidden="true" />
        </a>
      </div>
    </div>
    <div className="mt-[16px] flex flex-col gap-[16px]">
      <div className="flex items-center gap-[12px]">
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-white/70">
          <img
            src="/figmaAssets/ceo-phone-icon.svg"
            alt=""
            aria-hidden="true"
            className="h-[20px] w-[20px]"
          />
        </div>
        <div>
          <p className="font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-[#4a5565]">
            Phone
          </p>
          <a href="tel:+923217774722" target="_blank" className="font-['Inter',sans-serif] text-[16px] font-semibold leading-[24px] tracking-[-0.3125px] text-[#0a0a0a]">
            +92 321777 4722
          </a>
        </div>
      </div>
      <div className="flex items-center gap-[12px]">
        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-white/70">
          <img
            src="/figmaAssets/ceo-email-icon.svg"
            alt=""
            aria-hidden="true"
            className="h-[20px] w-[20px]"
          />
        </div>
        <div className="min-w-0">
          <p className="font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-[#4a5565]">
            Email
          </p>
          <a href="mailto:arhamirfan@offshore-employee.com" target="_blank" className="break-all font-['Inter',sans-serif] text-[14px] font-semibold normal-case leading-[24px] tracking-[-0.3125px] text-[#0a0a0a] hover:underline lg:text-[15px]">
            arhamirfan@offshore-employee.com
          </a>
        </div>
      </div>
    </div>
  </div>
);

/* ─── Section ─────────────────────────────────────────────── */
export const CEOSpotlightSection = (): JSX.Element => (
  <section
    data-testid="section-ceo-spotlight"
    className="w-full bg-white py-[50px] lg:py-[72px] 2xl:py-[120px]"
  >
    <div className="mx-auto w-full max-w-[1228px] px-[12px] space-y-[24px]">
      {/* Top row: hero card + portrait */}
      <div className="flex flex-col gap-[24px] lg:flex-row">
        <HeroCard />
        <PortraitCard />
      </div>
      {/* Bottom row: 3 equal cards */}
      <div className="flex flex-col gap-[24px] lg:flex-row">
        <KeyBenefitsCard />
        <AboutCard />
        <ContactCEOCard />
      </div>
    </div>
  </section>
);
