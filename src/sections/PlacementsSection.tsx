"use client";

import { useEffect, useRef, useState } from "react";

interface StatBar {
  label: string;
  percent: number;
  color: string;
}

const BARS: StatBar[] = [
  { label: "Placement Rate", percent: 90, color: "#155dfc" },
  { label: "Client Satisfaction Increase", percent: 75, color: "#00c950" },
  { label: "Revenue Growth", percent: 85, color: "#51a2ff" },
];

const ANIMATION_DURATION_MS = 700;

const StatBarRow = ({
  bar,
  animate,
}: {
  bar: StatBar;
  animate: boolean;
}): JSX.Element => {
  const [displayPercent, setDisplayPercent] = useState(0);

  useEffect(() => {
    // Reset to 0 immediately if it goes out of view
    if (!animate) {
      setDisplayPercent(0);
      return;
    }

    const target = bar.percent;
    const startTime = performance.now();
    let frameId = 0;
    let cancelled = false;

    const tick = (now: number) => {
      if (cancelled) return;

      const progress = Math.min((now - startTime) / ANIMATION_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayPercent(Math.round(target * eased));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
    };
  }, [animate, bar.percent]);

  return (
    <div className="flex flex-col gap-[12px]">
      <div className="flex items-center justify-between">
        <span className="font-['Inter',sans-serif] text-[14px] font-medium leading-[20px] tracking-[-0.15px] text-[#0a0a0a]">
          {bar.label}
        </span>
        <span className="font-['Inter',sans-serif] text-[14px] font-bold leading-[20px] tracking-[-0.15px] text-[#0a0a0a]">
          {displayPercent}%
        </span>
      </div>
      <div className="h-[8px] w-full overflow-hidden rounded-full bg-[#e5e7eb]">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${animate ? bar.percent : 0}%`,
            backgroundColor: bar.color,
          }}
        />
      </div>
    </div>
  );
};

export const PlacementsSection = (): JSX.Element => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Sets to true when entering, false when leaving
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-testid="section-placements"
      className="w-full bg-[#f9fafb] py-[50px] lg:py-[72px] 2xl:py-[120px]"
    >
      <div className="mx-auto w-full max-w-[1228px] px-[12px]">
        <div className="flex flex-col gap-[48px] lg:flex-row lg:items-center lg:gap-[16px]">
          {/* Left: heading + subtitle */}
          <div className="lg:flex-[7]">
            <h2
              className="font-['Inter',sans-serif] tracking-[0.123px] text-[#0a0a0a]"
              style={{ lineHeight: 1.14 }}
            >
              <span className="block font-light text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[55px] 2xl:text-[70px]">
                Rising Successful
                <br />
                Placements{" "}
              </span>
              <span className="font-bold text-[#bc0000] text-[30px] sm:text-[38px] lg:text-[48px] xl:text-[62px] 2xl:text-[80px]">
                Percentage
              </span>
            </h2>
            <p className="mt-[24px] max-w-[582px] font-['Inter',sans-serif] text-[14px] font-normal leading-[20px] tracking-[-0.15px] text-[#4a5565]">
              Pleasure is to be welcomed and every pain avoided but in certain
              circumstances and owing to the claims of duty.
            </p>
          </div>

          {/* Right: progress bars */}
          <div className="flex flex-col gap-[32px] rounded-[24px] py-[40px] lg:flex-[5]">
            <h3 className="font-['Inter',sans-serif] text-[24px] font-bold leading-[32px] tracking-[0.37px] text-[#0a0a0a] sm:text-[28px] lg:text-[32px]">
              Annual growth rate{" "}
              <span className="text-[#bc0000]">2024 - 2025</span>
            </h3>
            <div className="flex flex-col gap-[24px]">
              {BARS.map((bar) => (
                <StatBarRow key={bar.label} bar={bar} animate={isVisible} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};