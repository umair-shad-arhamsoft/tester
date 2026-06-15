"use client";

import { TrendingUp, Users, Wifi, type LucideIcon } from "lucide-react";

interface ValueProp {
  title: string;
  description: string;
  Icon: LucideIcon;
}

const VALUE_PROPS: ValueProp[] = [
  {
    title: "Growth Opportunities",
    description:
      "We invest in your career from day one — mentorship programmes, learning budgets, and clear paths to leadership.",
    Icon: TrendingUp,
  },
  {
    title: "Collaborative Culture",
    description:
      "Join a tight-knit, diverse team where every voice matters and your ideas directly shape the product road-map.",
    Icon: Users,
  },
  {
    title: "Remote Flexibility",
    description:
      "Work from anywhere with flexible schedules designed around your productivity, not just presence.",
    Icon: Wifi,
  },
];

const ValueCard = ({ prop }: { prop: ValueProp }): JSX.Element => {
  const { Icon } = prop;

  return (
    <article
      data-testid={`card-service-${prop.title.toLowerCase().replace(/[\s/]+/g, "-")}`}
      className="group flex flex-col rounded-[16px] border border-[#E5E7EB] bg-white p-[32px] transition-all duration-300 [@media(hover:hover)]:hover:-translate-y-[2px] [@media(hover:hover)]:hover:border-[#E5E7EB] [@media(hover:hover)]:hover:drop-shadow-[0px_4px_14.3px_rgba(0,0,0,0.13)]"
    >
      <div
        className="mt-[24px] relative flex h-[80px] w-[80px] items-center justify-center self-center rounded-full bg-[#f3f4f6] transition-all duration-500 ease-in-out after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:border-y-[1.5px] after:border-x-0 after:border-transparent after:content-[''] after:transition-transform after:duration-500 after:ease-in-out group-hover:after:border-t-[#364153] group-hover:after:border-b-[#364153] group-hover:after:rotate-90"
      >
        <Icon size={36} strokeWidth={1.5} className="transition-all duration-300" />
      </div>

      <h3 className="mt-[24px] text-center font-['Inter',sans-serif] text-[20px] font-semibold leading-[28px] tracking-[-0.4492px] text-[#101828]">
        {prop.title}
      </h3>

      <p className="mt-[12px] text-center font-['Inter',sans-serif] text-[14px] font-normal leading-[22.75px] tracking-[-0.1504px] text-[#4a5565]">
        {prop.description}
      </p>
    </article>
  );
};

export const WhyWorkSection = (): JSX.Element => (
  <section
    data-testid="section-why-work"
    className="w-full bg-white py-[50px] lg:py-[72px] 2xl:py-[120px]"
  >
    <div className="mx-auto w-full max-w-[1228px] px-[12px]">
      <h2 className="text-center font-['Inter',sans-serif] text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[40px] 2xl:text-[56px] font-medium leading-[1.18] tracking-[0.123px] text-[#0a0a0a]">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-[0.3em]">
          Why Work
          <span className="inline-flex items-center whitespace-nowrap rounded-full bg-[#bc0000] px-[15px] py-[3px] text-white">
            With Us
          </span>
        </span>
      </h2>

      <p className="mx-auto mt-[24px] max-w-[600px] text-center font-['Inter',sans-serif] text-[18px] font-normal leading-[28px] tracking-[-0.4395px] text-[#6a7282]">
        We build careers, not just fill roles. Here&apos;s what makes Offshore
        Employee a great place to grow.
      </p>

      <div className="mt-[48px] grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:mt-[64px] lg:grid-cols-3">
        {VALUE_PROPS.map((prop) => (
          <ValueCard key={prop.title} prop={prop} />
        ))}
      </div>
    </div>
  </section>
);
