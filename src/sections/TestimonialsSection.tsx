"use client";

import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

const imgTestimonial1 = "/figmaAssets/testimonial-1.png";
const imgTestimonial2 = "/figmaAssets/testimonial-2.png";
const imgTestimonial3 = "/figmaAssets/testimonial-3.png";
const imgTestimonial4 = "/figmaAssets/testimonial-4.png";

/* ─── Testimonial data (mapped array) ───────────────────────── */
interface Testimonial {
  name: string;
  title: string;
  image: string;
}

const testimonialsData: Testimonial[] = [
  { name: "John Anderson", title: "CTO, Soft Solutions", image: imgTestimonial1 },
  { name: "Dipak Nasrani", title: "CIO, Traveller Hub", image: imgTestimonial2 },
  { name: "Tristan Zikozi", title: "Sales Manager, Kurt", image: imgTestimonial3 },
  { name: "Sofia Zahon", title: "COO, China Mart", image: imgTestimonial4 },
];

/* ─── Single card ───────────────────────────────────────────── */
const TestimonialCard = ({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}): JSX.Element => (
  <div
    data-testid={`card-testimonial-${index}`}
    className="relative aspect-[286/384] w-full overflow-hidden rounded-[32px]"
  >
    <img
      src={testimonial.image}
      alt={`${testimonial.name}, ${testimonial.title}`}
      className="absolute inset-0 size-full object-cover"
      loading="lazy"
    />

    {/* Name plate sitting in the bottom-right notch */}
    <div className="absolute bottom-0 right-0 flex w-[55%] flex-col gap-[2px] rounded-tl-[24px] bg-[#f9fafb] px-[16px] py-[5px]">

      <p
        data-testid={`text-name-${index}`}
        className="font-['Inter',sans-serif] text-[15px] font-bold leading-[22px] tracking-[-0.15px] text-[#0f172a]"
      >
        {testimonial.name}
      </p>
      <p className="font-['Inter',sans-serif] text-[13px] font-normal leading-[16px] text-[#64748b]">
        {testimonial.title}
      </p>
    </div>
  </div>
);

/* ─── Section ───────────────────────────────────────────────── */
export const TestimonialsSection = (): JSX.Element => {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    const update = () => {
      setSnapCount(api.scrollSnapList().length);
      setSelected(api.selectedScrollSnap());
    };

    update();
    api.on("select", update);
    api.on("reInit", update);

    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section
      data-testid="section-testimonials"
      className="w-full bg-[#f9fafb] py-[50px] lg:py-[72px] 2xl:py-[120px]"
    >
      <div className="mx-auto w-full max-w-[1228px] px-[12px]">
        {/* Header */}
        <div className="mx-auto max-w-full text-center">
          <h2 className="font-['Inter',sans-serif] text-[28px] font-medium leading-[1.1] tracking-[0.37px] text-[#0a0a0a] md:text-[30px] lg:text-[40px] xl:text-[48px]">
            Stories From Our Happy Clients
          </h2>
          <p className="mt-[16px] font-['Inter',sans-serif] text-[14px] xl:text-[16px] 2xl:text-[18px] font-normal leading-[28px] tracking-[-0.44px] text-[#4a5565]">
            Hear what our clients say about their experience working with us.
          </p>
        </div>

        {/* Carousel */}
        <div className="mt-[48px]">
          <Carousel
            setApi={setApi}
            opts={{ align: "start", loop: false }}
            className="w-full"
            aria-label="Client testimonials"
          >
            <CarouselContent className="-ml-[24px]">
              {testimonialsData.map((testimonial, index) => (
                <CarouselItem
                  key={testimonial.name}
                  className="basis-[78%] pl-[24px] sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                >
                  <TestimonialCard testimonial={testimonial} index={index} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Pagination dots */}
          {snapCount > 1 && (
            <div className="mt-[32px] flex items-center justify-center gap-[8px]">
              {Array.from({ length: snapCount }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => api?.scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={selected === index}
                  data-testid={`dot-testimonial-${index}`}
                  className={`size-[8px] rounded-full transition-all duration-300 ${selected === index
                    ? "bg-[#ff6900]"
                    : "bg-[#d1d5dc] hover:bg-[#9ca3af]"
                    }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
