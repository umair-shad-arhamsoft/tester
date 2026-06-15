"use client";

import { useState } from "react";

/* ─── Card data (modular) ───────────────────────────────────── */
interface ServiceCard {
  title: string;
  description: string;
  icon: string;
}

const SERVICE_CARDS: ServiceCard[] = [
  {
    title: "Web Developers",
    description: "Highly skilled coders, software engineers, architects, programmers.",
    icon: "/figmaAssets/edge-icon-web.svg",
  },
  {
    title: "UI/UX Designers",
    description: "Experienced designers and animators for UI, UX, visuals, and interactions.",
    icon: "/figmaAssets/edge-icon-uiux.svg",
  },
  {
    title: "Software Engineers",
    description: "Experts who can identify and solve complex technical challenges for enterprises.",
    icon: "/figmaAssets/edge-icon-software.svg",
  },
  {
    title: "Project Managers",
    description: "Technical managers with expertise in PM tools, styles, and agile methodologies.",
    icon: "/figmaAssets/edge-icon-pm.svg",
  },
];

/* ─── Single service card ───────────────────────────────────── */
const ServiceCardItem = ({ card }: { card: ServiceCard }): JSX.Element => {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      data-testid={`card-service-${card.title.toLowerCase().replace(/[\s/]+/g, "-")}`}
      className={`flex cursor-pointer flex-col rounded-[16px] border bg-white p-[32px] transition-all duration-300 ${hovered
        ? "-translate-y-[2px] border-[#E5E7EB] drop-shadow-[0px_4px_14.3px_rgba(0,0,0,0.13)]"
        : "border-[#E5E7EB]"
        }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Title */}
      <h3 className="text-[20px] font-semibold leading-[28px] tracking-[-0.4492px] text-[#101828]">
        {card.title}
      </h3>

      {/* Icon badge (centered) */}
      <div
        className={`mt-[24px] relative flex h-[80px] w-[80px] items-center justify-center self-center rounded-full bg-[#f3f4f6]
    transition-all duration-500 ease-in-out
     after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:border-y-[1.5px] after:border-x-0 after:border-transparent after:content-[''] after:transition-transform after:duration-500 after:ease-in-out
    ${hovered ? "after:border-t-[#364153] after:border-b-[#364153] after:rotate-90" : "after:border-t-transparent after:border-b-transparent after:rotate-0"}`}
      >
        <img src={card.icon} alt="" aria-hidden="true" className="h-[64px] w-[64px]" />
      </div>

      {/* Description */}
      <p className="mt-[24px] font-['Inter',sans-serif] text-[14px] font-normal leading-[22.75px] tracking-[-0.1504px] text-[#4a5565]">
        {card.description}
      </p>

      {/* HIRE NOW link */}
      <a
        href="/hire-talent"
        data-testid={`link-hire-now-${card.title.toLowerCase().replace(/[\s/]+/g, "-")}`}
        className={`mt-auto inline-flex items-center gap-[8px] pt-[24px] font-['Inter',sans-serif] text-[14px] font-semibold leading-[20px] tracking-[-0.1504px] ${hovered ? "text-[#bc0000]" : "text-[#101828]"}`}
      >
        <span>HIRE NOW</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`h-[16px] w-[16px] transition-all duration-300 ${hovered ? "translate-x-[10px]" : ""
            }`}
        >
          <path
            d="M3.33333 8H12.6667M8 12.6667L12.6667 8L8 3.33333"
            stroke="currentColor"
            strokeWidth="1.33333"
          />
        </svg>
      </a>
    </article>
  );
};

/* ─── Section ───────────────────────────────────────────────── */
export const EdgeSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white py-[50px] lg:py-[72px] 2xl:py-[120px]">
      <div className="mx-auto w-full max-w-[1228px] px-[12px]">

        {/* Heading */}
        <h2
          className="text-center font-['Inter',sans-serif] font-medium tracking-[0.123px] text-[#0a0a0a] text-[22px] sm:text-[28px] lg:text-[38px] xl:text-[50px] 2xl:text-[72px] leading-normal lg:leading-[1.2]"
        >
          <span className="whitespace-normal sm:whitespace-nowrap mb-2 block">
            Top IT{" "}
            <span className="relative top-[-1px] sm:top-[-2px] md:top-[-3px] xl:top-[-4px] 2xl:top-[-6px] inline-block whitespace-nowrap rounded-full bg-[#bc0000] px-[15px] py-[3px] align-middle text-white">
              Talent
            </span>{" "}
            with
          </span>
          <span className="whitespace-normal sm:whitespace-nowrap block">
            {" "}Cutting-Edge{" "}
            <span className="relative top-[-3px] md:top-[-4px] xl:top-[-6px] 2xl:top-[-9px] inline-block whitespace-nowrap rounded-full border-[2px] border-[#bc0000] px-[15px] py-[3px] align-middle">
              Strategy
            </span>
          </span>
        </h2>

        {/* Subtitle */}
        <p className="mx-auto mt-[24px] max-w-[746px] text-center font-['Inter',sans-serif] text-[14px] xl:text-[16px] 2xl:text-[18px] font-normal leading-[28px] tracking-[-0.4395px] text-[#6a7282]">
          We connect businesses with exceptional IT professionals who drive
          innovation, long-term success, and sustainable growth.
        </p>

        {/* Card grid */}
        <div className="mt-[48px] grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3 xl:grid-cols-4">
          {SERVICE_CARDS.map((card) => (
            <ServiceCardItem key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};
