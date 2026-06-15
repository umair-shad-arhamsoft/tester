"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const imgProfile = "/figmaAssets/faq-profile.png";
const iconPhone = "/figmaAssets/faq-icon-phone.svg";
const iconEmail = "/figmaAssets/faq-icon-email.svg";

/* ─── FAQ data (props array) ────────────────────────────────── */
interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Which industries do you specialize in?",
    answer:
      "We provide IT staffing services to businesses belonging to industries, including but not limited to healthcare, finance, retail, real estate, manufacturing, telecommunications, technology & education."
  },
  {
    question: "What jobs do you offer?",
    answer:
      "Software development, system administration, cybersecurity, data analysis, quality assurance, cloud computing, technical support, project management, business development, and marketing – we provide work opportunities for every role found in an IT company.",
  },
  {
    question: "Are there any fees for job seekers?",
    answer:
      "No, professionals can earn without spending a single penny. All that matters is the quality of work and the innovation you bring to the table.",
  },
  {
    question: "How long does it take to hire a developer?",
    answer:
      "With Offshore Employee, you can find the best remote engineers in the shortest possible time span. You can scale your hiring efforts globally while minimizing the time your teams spend on recruitment. We typically match most clients with the right developer for the job within 3-5 business days and often within the same day.",
  },
  {
    question: "How does Offshore Employee screen candidates?",
    answer:
      "We screen candidates based on their profiles and qualifications. Additional vetting is done through the hiring process.",
  },
];

/* ─── Single accordion item ─────────────────────────────────── */
const AccordionItem = ({
  item,
  isOpen,
  onToggle,
  index,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}): JSX.Element => (
  <div className="overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white">
    <button
      type="button"
      id={`faq-trigger-${index}`}
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={`faq-answer-${index}`}
      data-testid={`button-faq-${index}`}
      className="flex w-full items-center justify-between gap-[16px] px-[24px] py-[20px] text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1761ce]/40"
    >
      <span className="font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-semibold leading-[24px] tracking-[-0.31px] text-[#0a0a0a]">
        {item.question}
      </span>
      <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full bg-[#f3f4f6] text-[#4a5565]">
        {isOpen ? (
          <Minus className="size-[14px]" />
        ) : (
          <Plus className="size-[14px]" />
        )}
      </span>
    </button>

    <div
      id={`faq-answer-${index}`}
      role="region"
      aria-labelledby={`faq-trigger-${index}`}
      hidden={!isOpen}
      className={`grid transition-all duration-300 ease-in-out ${
        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="overflow-hidden">
        <p
          data-testid={`text-faq-answer-${index}`}
          className="px-[24px] pb-[20px] font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-[#4a5565]"
        >
          {item.answer}
        </p>
      </div>
    </div>
  </div>
);

/* ─── Section ───────────────────────────────────────────────── */
export const FaqSection = (): JSX.Element => {
  // Track a single active index (0 means the first item is open by default)
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Switch to the newly clicked index, or close it if clicked again
  const toggle = (index: number) =>
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));

  return (
    <section
      data-testid="section-faq"
      className="w-full bg-white py-[50px] lg:py-[72px] 2xl:py-[120px]"
    >
      <div className="mx-auto grid w-full max-w-[1228px] px-[12px] grid-cols-1 gap-[32px] lg:grid-cols-[373px_1fr] lg:gap-[48px]">
        {/* Left column: contact cards */}
        <div className="flex flex-col gap-[24px]">
          {/* Dark contact card */}
          <div
            className="relative overflow-hidden rounded-[16px] p-[32px]"
            style={{
              backgroundImage:
                "linear-gradient(139deg, rgb(30,41,57) 0%, rgb(16,24,40) 100%)",
            }}
          >
            {/* Decorative circle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-[64px] right-[-64px] size-[128px] rounded-full bg-white/10"
            />

            <div className="relative">
              <div className="relative size-[80px] overflow-hidden rounded-full border-4 border-white/20">
                <div className="w-full h-full inset-0 overflow-hidden">
                  <img
                    src={imgProfile}
                    alt="Offshore Employee staffing consultant"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <h3 className="mt-[24px] font-['Inter',sans-serif] text-[20px] font-medium leading-[28px] tracking-[-0.45px] text-white">
                We're Your Moving Solution
              </h3>
              <p className="mt-[8px] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-normal leading-[23px] tracking-[-0.15px] text-white/80">
                Get expert IT staffing solutions tailored to your needs
              </p>

              <a
                href="/contact"
                data-testid="button-contact-us"
                className="mt-[24px] px-[30px] py-[12px] w-full inline-flex items-center justify-center rounded-full border-2 border-[#1761ce] bg-[#1761ce] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-white hover:text-[#1761ce]"
              >
                Contact us
              </a>
            </div>
          </div>

          {/* Light contact details card */}
          <div className="rounded-[16px] bg-[#f9fafb] px-[32px] py-[28px]">
            <h3 className="font-['Inter',sans-serif] text-[20px] font-semibold leading-[28px] tracking-[-0.45px] text-[#0a0a0a]">
              Contact Us
            </h3>

            <div className="mt-[24px] flex flex-col gap-[16px]">
              {/* Phone */}
              <div className="flex items-center gap-[12px]">
                <span className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[#e5e7eb]">
                  <img src={iconPhone} alt="" className="size-[20px]" />
                </span>
                <div>
                  <p className="font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-[#4a5565]">
                    Phone
                  </p>
                  <a
                    href="tel:+13524312004"
                    target="_blank"
                    data-testid="text-phone"
                    className="block truncate font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-semibold leading-[24px] tracking-[-0.31px] text-[#0a0a0a] transition-colors hover:text-[#1761ce]"
                  >
                    +1 352 431 2004
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-[12px]">
                <span className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[#e5e7eb]">
                  <img src={iconEmail} alt="" className="size-[20px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-[#4a5565]">
                    Email
                  </p>
                  <a
                    href="mailto:contact@offshore-employee.com"
                    target="_blank"
                    data-testid="link-email"
                    className="block break-all font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-semibold normal-case leading-[24px] tracking-[-0.31px] text-[#0a0a0a] transition-colors hover:text-[#1761ce]"
                  >
                    contact@offshore-employee.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: FAQ */}
        <div className="flex flex-col gap-[32px]">
          <div>
            <p className="font-['Inter',sans-serif] text-[14px] font-medium tracking-[-0.15px] text-[#ff6900]">
              FAQ's
            </p>
            <h2 className="mt-[12px] font-['Inter',sans-serif] text-[22px] sm:text-[28px] font-medium leading-[36px] tracking-[0.37px] text-[#0a0a0a] md:text-[30px] lg:text-[36px] sm:leading-[40px]">
              Frequently Asked Questions
            </h2>
            <p className="mt-[12px] font-['Inter',sans-serif] text-[14px] xl:text-[16px] 2xl:text-[18px] font-normal leading-[24px] tracking-[-0.31px] text-[#4a5565]">
              Find answers to common questions about our offshore IT staffing
              services
            </p>
          </div>

          <div className="flex flex-col gap-[12px]">
            {FAQ_ITEMS.map((item, index) => (
              <AccordionItem
                key={item.question}
                item={item}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => toggle(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
