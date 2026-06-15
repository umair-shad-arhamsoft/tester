"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const imgCybersecurity = "/figmaAssets/specialty-cybersecurity.png";
const imgItProject = "/figmaAssets/specialty-it-project.png";
const imgSoftwareDev = "/figmaAssets/specialty-software-dev.png";

/* ─── Card data (modular) ───────────────────────────────────── */
interface SpecialtyIcon {
  src: string;
  /**
   * true  → the SVG is already a complete circular badge (Figma exported it
   *         as a 40px image-filled circle) and is rendered as-is.
   * false → the SVG is a line icon on a transparent background and is wrapped
   *         in a light circle so it reads over the dark image overlay.
   */
  badge: boolean;
}

interface SpecialtyCard {
  title: string[];
  description: string;
  image: string;
  icons: SpecialtyIcon[];
}

const SPECIALTY_CARDS: SpecialtyCard[] = [
  {
    title: ["Cybersecurity", "Services"],
    description:
      "Protecting businesses with smart cybersecurity and threat protection.",
    image: imgCybersecurity,
    icons: [
      { src: "/figmaAssets/cybersecuirty-icon-1.svg", badge: true },
      { src: "/figmaAssets/cybersecuirty-icon-2.svg", badge: true },
    ],
  },
  {
    title: ["IT Project", "Management"],
    description:
      "Our experts ensure the efficient oversight and delivery of your technology projects.",
    image: imgItProject,
    icons: [{ src: "/figmaAssets/it-project-management-1.svg", badge: true }],
  },
  {
    title: ["Software", "Development"],
    description:
      "Leverage the expertise of our experienced team to improve your project speed and efficiency.",
    image: imgSoftwareDev,
    icons: [
      { src: "/figmaAssets/software-development-1.svg", badge: false },
      { src: "/figmaAssets/software-development-2.svg", badge: false },
    ],
  },
];

/* ─── Single specialty card ─────────────────────────────────── */
const SpecialtyCardItem = ({ card }: { card: SpecialtyCard }): JSX.Element => {
  const slug = card.title.join("-").toLowerCase().replace(/\s+/g, "-");

  return (
    <article
      data-testid={`card-specialty-${slug}`}
      className="group flex w-[min(86vw,360px)] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-[4px] hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)] lg:w-auto"
    >
      {/* Image area */}
      <div className="p-[18px]">
        <div className="relative h-[340px] overflow-hidden rounded-[16px] shadow-[0_15px_11.3px_rgba(0,0,0,0.12)] sm:h-[382px]">
          <img
            src={card.image}
            alt={card.title.join(" ")}
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Dark overlay for white-text readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/10"
          />

          {/* Icon badges (top-right) — decorative */}
          <div
            aria-hidden="true"
            className="absolute right-[17px] top-[18px] flex flex-col gap-[8px]"
          >
            {card.icons.map((icon, i) =>
              icon.badge ? (
                <img
                  key={i}
                  src={icon.src}
                  alt=""
                  aria-hidden="true"
                  className="size-[40px] rounded-full"
                />
              ) : (
                <span
                  key={i}
                  className="flex size-[40px] items-center justify-center rounded-full bg-white/95 shadow-sm backdrop-blur"
                >
                  <img
                    src={icon.src}
                    alt=""
                    aria-hidden="true"
                    className="size-[20px]"
                  />
                </span>
              ),
            )}
          </div>

          {/* Title + Premium tag (bottom-left) */}
          <div className="absolute bottom-[26px] left-[27px] right-[24px]">
            <h3 className="text-[24px] font-semibold leading-[28px] tracking-[0.07px] text-white">
              {card.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h3>
            <p className="mt-[8px] font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-white/90">
              Premium Service
            </p>
          </div>
        </div>
      </div>

      {/* Bottom content */}
      <div className="flex flex-1 flex-col px-[24px] pb-[24px] pt-[10px]">
        <p className="font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-semibold leading-[20px] tracking-[-0.15px] text-[#bc0000]">
          Service Overview
        </p>
        <p className="mt-[12px] font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-[#4a5565]">
          {card.description}
        </p>

        {/* Consistent Hire Expert button */}
        <div className="mt-auto pt-[24px]">
          <a
            href="/hire-talent"
            data-testid={`button-hire-expert-${slug}`}
            className="px-[26px] 2xl:px-[30px] py-[10px] 2xl:py-[12px] max-w-full sm:max-w-[158px] 2xl:max-w-[170px] w-full inline-flex items-center justify-center rounded-full border-2 border-[#101828] bg-[#101828] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#101828]"
          >
            Hire Expert
          </a>
        </div>
      </div>
    </article>
  );
};

/* ─── Section ───────────────────────────────────────────────── */
export const SpecialtiesSection = (): JSX.Element => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const { scrollLeft, scrollWidth, clientWidth } = track;
    const maxScroll = scrollWidth - clientWidth;
    setCanScrollLeft(scrollLeft > 1);
    setCanScrollRight(scrollLeft < maxScroll - 1);
  }, []);

  useEffect(() => {
    updateScrollState();
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      track.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByCards = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("article");
    const amount = card ? card.clientWidth + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <section
      data-testid="section-specialties"
      className="w-full bg-gradient-to-b from-[#f9fafb] to-[#f1f1f1] py-[50px] lg:py-[72px] 2xl:py-[120px]"
    >
      <div className="mx-auto w-full max-w-[1228px] px-[12px]">
        {/* Header row */}
        <div className="flex flex-col gap-[30px] sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-[656px]">
            <h2 className="font-['Inter',sans-serif] text-[28px] font-medium leading-[36px] tracking-[0.37px] text-[#0a0a0a] md:text-[30px] lg:text-[36px] sm:leading-[40px]">
              Our IT Recruitment Specialties
            </h2>
            <p className="mt-[12px] font-['Inter',sans-serif] text-[14px] xl:text-[16px] 2xl:text-[18px] font-normal leading-[26px] tracking-[-0.15px] text-[#4a5565]">
              Connecting businesses with skilled IT professionals for every
              technical need.
            </p>
          </div>

          {/* Nav arrows (functional on overflow / mobile-tablet) */}
          <div className="flex shrink-0 gap-[8px]">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!canScrollLeft}
              data-testid="button-specialties-prev"
              aria-label="Previous specialties"
              className="flex size-[40px] items-center justify-center rounded-full border border-[#d1d5dc] text-[#0a0a0a] transition-all duration-300 hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#d1d5dc] disabled:hover:bg-transparent disabled:hover:text-[#0a0a0a]"
            >
              <ArrowLeft className="size-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!canScrollRight}
              data-testid="button-specialties-next"
              aria-label="Next specialties"
              className="flex size-[40px] items-center justify-center rounded-full border border-[#d1d5dc] text-[#0a0a0a] transition-all duration-300 hover:border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#d1d5dc] disabled:hover:bg-transparent disabled:hover:text-[#0a0a0a]"
            >
              <ArrowRight className="size-[18px]" />
            </button>
          </div>
        </div>

        {/* Card track: horizontal scroll on mobile, 3-col grid on desktop */}
        <div
          ref={trackRef}
          className="mt-[48px] flex snap-x snap-mandatory gap-[24px] overflow-x-auto pb-[8px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:overflow-visible"
        >
          {SPECIALTY_CARDS.map((card) => (
            <SpecialtyCardItem key={card.title.join(" ")} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};
