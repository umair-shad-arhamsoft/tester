import { ArrowRight } from "lucide-react";
const imageOne = "/figmaAssets/1.jpg";
const imageTwo = "/figmaAssets/2.jpg";
const imageThree = "/figmaAssets/3.jpg";
const imageFour = "/figmaAssets/4.jpg";
const imageFive = "/figmaAssets/5.jpg";
const imageSix = "/figmaAssets/6.jpg";

/* ─── Data ──────────────────────────────────────────────────── */

const STATS = [
  {
    value: "98%",
    label: "Client Satisfaction",
    gradient: "linear-gradient(161deg, #ee5a3e 0%, #bc0000 100%)",
    valueCls: "text-white",
    labelCls: "text-white",
  },
  {
    value: "500+",
    label: "Happy Clients",
    gradient: "linear-gradient(160.8deg, #ffdf20 0%, #fdc700 100%)",
    valueCls: "text-[#0a0a0a]",
    labelCls: "text-[#0a0a0a]",
  },
  {
    value: "72hr",
    label: "Avg. Match Time",
    gradient: "linear-gradient(161deg, #d0c0e0 0%, #a698b2 100%)",
    valueCls: "text-white",
    labelCls: "text-white",
  },
];

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Staffy is very accurate when comes to helping you find a job and if that job finishes, They help you to find an another job...",
    name: "Nathan Felix",
    title: "MANAGER, CYPERTECH PVT LTD",
    avatar: imageOne,
  },
  {
    quote:
      "I really appreciated the outstanding time, work & effort that the entire staff put into finding me an excellent job placement, Thank you so much.",
    name: "Eloise Juniper",
    title: "VICE PRESIDENT, DAILY NEWS",
    avatar: imageTwo,
  },
  {
    quote:
      "Know how to pursue pleasure rationally encounter that are extremely painful again loves finding me an excellent job placement, Thank you so much.",
    name: "Ivor Hector",
    title: "FOUNDER, FUTURA TECH",
    avatar: imageThree,
  },
  {
    quote:
      "Undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find chooses to enjoy a pleasure.",
    name: "Freddie Esther",
    title: "TEAM LEADER, SYSCO SOLUTIONS",
    avatar: imageFour,
  },
  {
    quote:
      "Expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one dislikes avoids extremely.",
    name: "Eloise Juniper",
    title: "VICE PRESIDENT, DAILY NEWS",
    avatar: imageFive,
  },
  {
    quote:
      "Take a trivial example, which of us ever undertakes laborious physical exercise advantage of human happiness one dislikes avoids extremely.",
    name: "Nathan Felix",
    title: "MANAGER, CYPERTECH PVT LTD",
    avatar: imageSix,
  },
];

/* ─── Sub-components ─────────────────────────────────────────── */

const StarRating = (): JSX.Element => (
  <div className="flex items-center gap-[4px]">
    {Array.from({ length: 5 }).map((_, i) => (
      <div key={`star-${i}`}>
        <img
          src="/figmaAssets/Icon.svg"
          alt=""
          aria-hidden="true"
          className="w-[16px] h-[16px] object-contain"
        />
      </div>
    ))}
  </div>
);

const TestimonialCard = ({ t }: { t: Testimonial }): JSX.Element => (
  <div className="flex flex-col gap-0 rounded-[16px] border border-[#e5e7eb] bg-white p-[32px]">
    <div className="flex items-center justify-between">
      <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-full bg-[#f3f4f6]">
        <img
          src="/figmaAssets/testio-commas.svg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-contain"
        />
      </div>
      <StarRating />
    </div>

    <p
      className="mt-[16px] font-['Inter',sans-serif] font-medium text-[#1e2939] min-h-[91px]"
      style={{ fontSize: 14, lineHeight: "22.75px", letterSpacing: -0.1504 }}
    >
      {t.quote}
    </p>

    <div className="mt-[24px] flex items-center gap-[16px]">
      <img
        src={t.avatar}
        alt={t.name}
        className="h-[48px] w-[48px] shrink-0 rounded-full object-cover ring-2 ring-white"
        loading="lazy"
      />
      <div className="flex flex-col gap-[2px]">
        <p
          className="font-['Inter',sans-serif] font-bold text-[#101828] whitespace-nowrap"
          style={{ fontSize: 16, lineHeight: "24px", letterSpacing: -0.3125 }}
        >
          {t.name}
        </p>
        <p
          className="font-['Inter',sans-serif] font-normal text-[#364153]"
          style={{ fontSize: 12, lineHeight: "16px" }}
        >
          {t.title}
        </p>
      </div>
    </div>
  </div>
);

/* ─── Section ────────────────────────────────────────────────── */

export const TestimonialsClientSection = (): JSX.Element => {
  return (
    <>
      {/* ══ Main white section ══════════════════════════════════ */}
      <section className="w-full bg-white py-[50px] lg:py-[72px] 2xl:py-[120px]">
        <div className="mx-auto w-full max-w-[1228px] px-[12px]">

          {/* ── Row 1: Heading card + Stats ── */}
          <div className="flex flex-col gap-[24px] lg:flex-row lg:items-stretch lg:gap-[26px]">

            {/* Heading card */}
            <div
              className="flex flex-col justify-center rounded-[24px] bg-[#f9fafb] px-[32px] py-[40px] sm:px-[48px] sm:py-[52px] lg:flex-1"
              style={{ minHeight: 340 }}
            >
              <h2 className="font-['Inter',sans-serif] leading-none text-[#0a0a0a]">
                <span
                  className="block font-light text-[30px] sm:text-[36px] lg:text-[40px] xl:text-[48px] 2xl:text-[70px]"
                  style={{ lineHeight: 1.23 }}
                >
                  Discover what
                </span>
                <span
                  className="block font-bold text-[#bc0000] text-[32px] sm:text-[40px] lg:text-[48px] xl:text-[55px] 2xl:text-[80px]"
                  style={{ lineHeight: 1.075 }}
                >
                  clients say
                </span>
                <span
                  className="block font-light text-[30px] sm:text-[36px] lg:text-[40px] xl:text-[48px] 2xl:text-[70px]"
                  style={{ lineHeight: 1.23 }}
                >
                  about us
                </span>
              </h2>
              <p
                className="mt-[24px] font-['Inter',sans-serif] font-normal text-[#4a5565]"
                style={{ fontSize: 18, lineHeight: "28px", letterSpacing: -0.4395, maxWidth: 576 }}
              >
                Don't just take our word for it. Hear from companies we've helped
                transform their IT teams.
              </p>
            </div>

            {/* Stats column */}
            <div className="flex flex-col text-center sm:text-start flex-wrap gap-[16px] lg:w-[390px] sm:flex-row lg:flex-col lg:flex-nowrap">
              {STATS.map((s) => (
                <div
                  key={s.value}
                  className="flex flex-1 flex-col w-full justify-between rounded-[24px] p-[15px] sm:p-[32px] lg:flex-none"
                  style={{ background: s.gradient, minHeight: 134 }}
                >
                  <p
                    className={`font-['Inter',sans-serif] font-bold ${s.valueCls} text-[30px] md:text-[48px] leading-[48px]`}
                    style={{ letterSpacing: 0.3516 }}
                  >
                    {s.value}
                  </p>
                  <p
                    className={`font-['Inter',sans-serif] font-normal ${s.labelCls}`}
                    style={{ fontSize: 14, lineHeight: "20px", letterSpacing: -0.1504 }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Row 2: Testimonial grid ── */}
          <div className="mt-[80px] grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <TestimonialCard key={`${t.name}-${i}`} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA section ════════════════════════════════════════ */}
      <section
        className="w-full py-[50px] lg:py-[72px] 2xl:py-[120px]"
        style={{
          background:
            "linear-gradient(164.47deg, #faf5ff 0%, #eff6ff 50%, #f3e8ff 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1228px] px-[12px]">
          <div className="relative w-full overflow-hidden rounded-[24px] bg-white px-[32px] py-[64px] text-center shadow-[0px_8px_24px_rgba(0,0,0,0.08)]">
            {/* Decorative blurs */}
            <div
              className="pointer-events-none absolute left-[55%] top-[16px] h-[256px] w-[256px] rounded-full bg-[#e9d4ff] opacity-30 blur-[64px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-[30%] top-[48px] h-[256px] w-[256px] rounded-full bg-[#bedbff] opacity-30 blur-[64px]"
              aria-hidden="true"
            />

            <div className="relative">
              <h2
                className="font-['Inter',sans-serif] font-bold text-[#0a0a0a] text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[40px] 2xl:text-[48px]"
                style={{ lineHeight: 1, letterSpacing: 0.3516 }}
              >
                Ready to Transform Your Team?
              </h2>
              <p
                className="mx-auto mt-[20px] font-['Inter',sans-serif] font-normal text-[#4a5565] opacity-90"
                style={{ fontSize: 20, lineHeight: "28px", letterSpacing: -0.4492, maxWidth: 672 }}
              >
                Join hundreds of companies who have found their perfect IT talent
                through Offshore Employee.
              </p>
              <div className="mt-[40px] flex justify-center">
                <a
                  href="/contact"
                  className="mt-[24px] group gap-3 px-[19px] py-[12px] w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-[#bc0000] bg-[#bc0000] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#be0202]"
                >
                  Get Consultation
                  <ArrowRight size={18} strokeWidth={2} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
