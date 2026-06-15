"use client";

import { useState } from "react";
import { Send, MapPin, Phone, Clock, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/api-request";
import { contactEnquirySchema, normalizeEmail } from "@shared/validation";
import { scrollToFirstFormError } from "@/lib/form-utils";
import { SharedHeader } from "@/components/SharedHeader";
import { FooterSection } from "@/sections/FooterSection";

const CONTACT_MESSAGE_MAX_LENGTH = 1000;

/* ─── Contact info cards data ────────────────────────────────── */
const CONTACT_CARDS = [
  {
    id: "visit",
    title: "Visit Us",
    icon: MapPin,
    iconBg: "bg-[#155dfc]",
    gradientFrom: "#eff6ff",
    gradientTo: "#dbeafe",
    lines: ["54 Berrick 2nd St Boston,", "MCA 02115, United States."],
    isPhone: false,
  },
  {
    id: "call",
    title: "Call Us",
    icon: Phone,
    iconBg: "bg-[#f54900]",
    gradientFrom: "#fff7ed",
    gradientTo: "#ffedd4",
    lines: ["+1 352 431 2004", "contact@offshore-employee.com"],
    isPhone: true,
  },
  {
    id: "hours",
    title: "Working Hours",
    icon: Clock,
    iconBg: "bg-[#00a63e]",
    gradientFrom: "#f0fdf4",
    gradientTo: "#dcfce7",
    lines: ["Mon - Fri: 9am - 5pm", "Sat - Sun: OFF"],
    isPhone: false,
  },
];

/* ─── Page ───────────────────────────────────────────────────── */
export default function ContactPage(): JSX.Element {
  const { toast } = useToast();

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const result = contactEnquirySchema.safeParse(form);
    if (result.success) {
      setErrors({});
      return true;
    }
    const next: Partial<Record<keyof typeof form, string>> = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof typeof form;
      if (field && !next[field]) next[field] = issue.message;
    }
    setErrors(next);
    scrollToFirstFormError(next, ["name", "email", "phone", "message"]);
    return false;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/contact", {
        ...form,
        email: normalizeEmail(form.email),
      });
      toast({
        title: "Message sent!",
        description: "We'll get back to you as soon as possible.",
      });
      setForm({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    } catch {
      toast({
        title: "Message not sent",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const isPending = isSubmitting;

  return (
    <div className="min-h-screen w-full bg-white">

      <section className="w-full bg-black px-3 py-3 sm:px-4 sm:py-4 md:px-6 md:py-6">
        <div
          className="relative mx-auto w-full overflow-hidden rounded-[22px] min-h-[300px] lg:min-h-[485px]"
        >

          <div className="contact-hero-mask pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <img
              src="/figmaAssets/contact-us-banner-bg.png"
              alt=""
              className="h-full w-full object-cover hidden xl:block"
            />
          </div>

          <div className="relative z-20">
            <SharedHeader menuId="contact-mobile-menu" />
          </div>
        </div>
      </section>

      <section className="w-full relative mt-[-200px] lg:mt-[-310px]">
        <div className="mx-auto max-w-[1228px] px-[12px]">
          <div className="relative z-10 w-full">
            <div
              data-testid="card-ready-to-step-in"
              className="relative min-h-[260px] sm:min-h-[300px] overflow-hidden rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.25)] selection:bg-[#bc0000]/20 lg:aspect-[1685/670]"
            >
              <img
                src="/figmaAssets/contact-banner.png"
                alt="We're Ready to Step In — Offshore Employee digital business card"
                className="pointer-events-none absolute inset-0 h-full w-full object-none sm:object-cover object-center"
              />
              <div className="relative z-10 flex h-full flex-col justify-center px-8 py-10 sm:px-12 sm:py-12 lg:px-[60px]">
                <div className="max-w-[560px] selection:bg-[#bc0000]/20 selection:text-[#0a0a0a]">
                  <h1 className="text-[#0a0a0a] antialiased">
                    <span
                      className="block font-['Inter',sans-serif] text-[26px] sm:text-[30px] lg:text-[36px] xl:text-[42px] 2xl:text-[60px] font-normal tracking-[-0.01em]"
                      style={{ lineHeight: 1.06 }}
                    >
                      {`We're Ready to`}
                    </span>
                    <span
                      className="block text-[30px] sm:text-[38px] lg:text-[48px] xl:text-[64px] 2xl:text-[84px]"
                      style={{
                        fontFamily: "var(--font-american-typewriter), 'American Typewriter', serif",
                        fontWeight: 400,
                        lineHeight: 1.02,
                      }}
                    >
                      Step In
                    </span>
                  </h1>
                  <p className="mt-4 max-w-[350px] md:max-w-[380px] lg:max-w-[460px] font-['Inter',sans-serif] italic text-[#4a5565] text-[14px] xl:text-[16px] 2xl:text-[18px] leaing-[26px] 2xl:leading-[30px]">
                    Discover how our collaborations with trusted partners have
                    driven success and innovation in every project.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── White content area ──────────────────────────────────── */}
      {/* Modest top padding pulls the form close to the hero card. */}
      <section className="w-full bg-white py-[50px] lg:py-[72px] 2xl:py-[120px]">
        <div className="mx-auto max-w-[1228px] px-[12px]">

          {/* ── Single unified card: form (left) + red panel nested (right) ── */}
          <div
            data-testid="card-contact-form"
            className="relative w-full rounded-[24px] border-2 border-[#f3f4f6] bg-white px-[15px] sm:px-[30px] py-[29px] xl:min-h-[620px]"
          >

            {/* ── Form section (constrained left column at xl, ~718px) ── */}
            <div className="xl:max-w-[675px]">
              <h2 className="mb-[32px] font-['Inter',sans-serif] text-[22px] font-semibold leading-[32px] tracking-[0.07px] text-[#0a0a0a] sm:text-[24px]">
                Send us a message
              </h2>

              <form onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col gap-[16px]">

                  {/* Name + Email row */}
                  <div className="flex flex-col gap-[16px] sm:flex-row sm:gap-[24px]">
                    <div className="flex flex-1 flex-col gap-[8px]">
                      <label
                        htmlFor="contact-name"
                        className="font-['Inter',sans-serif] text-[14px] font-semibold leading-[20px] tracking-[-0.15px] text-[#364153]"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange}
                        data-testid="input-contact-name"
                        className={`h-[50px] w-full rounded-[14px] border px-[16px] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] tracking-[-0.3125px] text-[#0a0a0a] placeholder-[rgba(10,10,10,0.5)] outline-none transition-colors focus:border-[#9ca3af] focus:ring-1 focus:ring-[#9ca3af] ${errors.name ? "border-red-500" : "border-[#e5e7eb]"
                          }`}
                      />
                      {errors.name && (
                        <p
                          className="font-['Inter',sans-serif] text-[12px] text-red-500"
                          data-form-error="name"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col gap-[8px]">
                      <label
                        htmlFor="contact-email"
                        className="font-['Inter',sans-serif] text-[14px] font-semibold leading-[20px] tracking-[-0.15px] text-[#364153]"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={handleChange}
                        data-testid="input-contact-email"
                        className={`h-[50px] w-full rounded-[14px] border px-[16px] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] tracking-[-0.3125px] text-[#0a0a0a] placeholder-[rgba(10,10,10,0.5)] outline-none transition-colors focus:border-[#9ca3af] focus:ring-1 focus:ring-[#9ca3af] ${errors.email ? "border-red-500" : "border-[#e5e7eb]"
                          }`}
                      />
                      {errors.email && (
                        <p
                          className="font-['Inter',sans-serif] text-[12px] text-red-500"
                          data-form-error="email"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-[8px]">
                    <label
                      htmlFor="contact-phone"
                      className="font-['Inter',sans-serif] text-[14px] font-semibold leading-[20px] tracking-[-0.15px] text-[#364153]"
                    >
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={handleChange}
                      data-testid="input-contact-phone"
                      className={`h-[50px] w-full rounded-[14px] border px-[16px] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] tracking-[-0.3125px] text-[#0a0a0a] placeholder-[rgba(10,10,10,0.5)] outline-none transition-colors focus:border-[#9ca3af] focus:ring-1 focus:ring-[#9ca3af] ${errors.phone ? "border-red-500" : "border-[#e5e7eb]"
                        }`}
                    />
                    {errors.phone && (
                      <p className="font-['Inter',sans-serif] text-[12px] text-red-500" data-testid="error-contact-phone" data-form-error="phone">{errors.phone}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-[8px]">
                    <div className="flex items-center justify-between gap-[8px]">
                      <label
                        htmlFor="contact-message"
                        className="font-['Inter',sans-serif] text-[14px] font-semibold leading-[20px] tracking-[-0.15px] text-[#364153]"
                      >
                        Message *
                      </label>
                      <span
                        data-testid="count-contact-message"
                        className={`font-['Inter',sans-serif] text-[12px] ${form.message.length > CONTACT_MESSAGE_MAX_LENGTH
                          ? "text-red-500"
                          : "text-[#6a7282]"
                          }`}
                      >
                        {form.message.length}/{CONTACT_MESSAGE_MAX_LENGTH}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Tell us about your project..."
                      value={form.message}
                      onChange={handleChange}
                      data-testid="input-contact-message"
                      maxLength={1000}
                      className={`w-full resize-none rounded-[14px] border px-[16px] py-[12px] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] tracking-[-0.3125px] text-[#0a0a0a] placeholder-[rgba(10,10,10,0.5)] outline-none transition-colors focus:border-[#9ca3af] focus:ring-1 focus:ring-[#9ca3af] ${errors.message ? "border-red-500" : "border-[#e5e7eb]"
                        }`}
                      style={{ height: 170 }}
                    />
                    {errors.message && (
                      <p className="font-['Inter',sans-serif] text-[12px] text-red-500" data-testid="error-contact-message" data-form-error="message">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit */}
                  <div className="pt-[4px]">
                    <button
                      type="submit"
                      data-testid="button-send-message"
                      disabled={isPending}
                      className="mt-[16px] px-[30px] py-[12px] w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-[#101828] bg-[#101828] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#101828] gap-3 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-[#101828] disabled:hover:text-white disabled:hover:border-[#101828] disabled:hover:shadow-none"
                    >
                      {isPending ? (
                        <>
                          Sending...
                          <Loader2 size={15} className="animate-spin" />
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={15} />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* ── Red contact info panel ─────────────────────────────────
                Desktop: absolutely positioned nested inside the white card,
                inset ~30px from the card's top / right edges, sized to its
                content so all three cards stay inside the red box.
                Mobile/tablet: rendered as a normal block below the form. */}
            <div
              data-testid="panel-contact-info"
              className="mt-[32px] rounded-[16px] bg-[#bc0000] p-[10px] sm:p-[32px] xl:absolute xl:right-[30px] xl:top-[30px] xl:mt-0 xl:w-[430px]"
            >
              <div className="flex flex-col gap-[18px]">
                {CONTACT_CARDS.map(({ id, title, icon: Icon, iconBg, gradientFrom, gradientTo, lines, isPhone }) => (
                  <div
                    key={id}
                    data-testid={`card-contact-${id}`}
                    className="flex flex-col sm:flex-row min-h-[150px] items-center gap-[16px] rounded-[16px] px-[20px] py-[24px]"
                    style={{
                      background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
                    }}
                  >
                    <div className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] ${iconBg}`}>
                      <Icon size={24} className="text-white" strokeWidth={2} />
                    </div>
                    <div className="flex flex-col gap-[4px]">
                      <p className="font-['Inter',sans-serif] text-[20px] font-bold leading-[28px] text-[#0a0a0a]">
                        {title}
                      </p>
                      {lines.map((line, i) => {
                        const lineCls =
                          "font-['Inter',sans-serif] text-[16px] font-normal leading-[24px] text-[#364153] break-all";

                        if (isPhone && i === 0) {
                          return (
                            <a
                              key={i}
                              href={`tel:${line.replace(/\s/g, "")}`}
                              className={`${lineCls} hover:text-[#bc0000] transition-colors`}
                            >
                              {line}
                            </a>
                          );
                        }

                        if (isPhone && i === 1) {
                          return (
                            <a
                              key={i}
                              href={`mailto:${line}`}
                              className={`${lineCls} lowercase hover:text-[#bc0000] transition-colors`}
                            >
                              {line}
                            </a>
                          );
                        }

                        return (
                          <p key={i} className={lineCls}>
                            {line}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
