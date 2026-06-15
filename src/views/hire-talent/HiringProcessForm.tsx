"use client";

import { useState } from "react";
import { Loader2, ArrowRight } from "lucide-react";
import { scrollToFirstFormError } from "@/lib/form-utils";
import { apiRequest } from "@/lib/api-request";
import {
  hireTalentEnquirySchema,
  HIRE_TALENT_EXPERIENCE_OPTIONS,
  normalizeEmail,
} from "@shared/validation";
import { DatePickerInput } from "@/components/DatePickerInput";
import {
  CONSIDERATIONS,
  STEPS,
  STEP_FIELDS,
  STEP_SUBHEADINGS,
} from "./form-config";

const SKILLS_STEP_INDEX = 2;

const getStepFieldIds = (stepIndex: number): string[] => {
  const ids = STEP_FIELDS[stepIndex].map((field) => field.id);
  if (stepIndex === SKILLS_STEP_INDEX) ids.push("yearsOfExperience");
  return ids;
};

const getAllFieldIds = (): string[] =>
  Array.from({ length: STEPS.length }, (_, index) => getStepFieldIds(index)).flat();

const EMPTY_FORM: Record<string, string> = {
  ...Object.fromEntries(STEP_FIELDS.flat().map((field) => [field.id, ""])),
  yearsOfExperience: "",
};

const HiringProcessForm = (): JSX.Element => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({ ...EMPTY_FORM });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = STEPS.length;
  const todayStr = new Date().toISOString().split("T")[0];
  const maxStartDateStr = `${new Date().getFullYear() + 1}-12-31`;

  const isPending = isSubmitting;

  // Validate the whole form with the shared schema; optionally narrow the
  // returned errors to just the supplied field ids (used for per-step gating).
  const collectErrors = (fieldIds?: string[]): Record<string, string> => {
    const result = hireTalentEnquirySchema.safeParse(formData);
    const all: Record<string, string> = {};
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !all[field]) all[field] = issue.message;
      }
    }
    if (!fieldIds) return all;
    const narrowed: Record<string, string> = {};
    for (const id of fieldIds) if (all[id]) narrowed[id] = all[id];
    return narrowed;
  };

  const progressPct = isPending ? 100 : Math.round((step / totalSteps) * 100);

  const handleChange = (id: string, value: string) => {
    const nextValue = id === "hours" ? value.replace(/\D/g, "") : value;
    setFormData((prev) => ({ ...prev, [id]: nextValue }));
    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  const handleExperienceChange = (value: string) => {
    setFormData((prev) => ({ ...prev, yearsOfExperience: value }));
    if (errors.yearsOfExperience) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.yearsOfExperience;
        return next;
      });
    }
  };

  const handleNext = () => {
    if (step >= totalSteps - 1) return;
    const stepIds = getStepFieldIds(step);
    const stepErrors = collectErrors(stepIds);
    if (Object.keys(stepErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepErrors }));
      scrollToFirstFormError(stepErrors, stepIds);
      return;
    }
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (isPending) return;
    if (step > 0) setStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    const allErrors = collectErrors();
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      const firstBadStep = STEP_FIELDS.findIndex((_fields, index) =>
        getStepFieldIds(index).some((id) => allErrors[id]),
      );
      if (firstBadStep >= 0) setStep(firstBadStep);
      scrollToFirstFormError(allErrors, getAllFieldIds(), firstBadStep >= 0 ? 250 : 100);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    try {
      const res = await apiRequest("POST", "/api/hire-talent", {
        ...formData,
        email: normalizeEmail(formData.email),
      });
      const contentType = res.headers.get("content-type") ?? "";
      if (!contentType.includes("application/json")) {
        throw new Error("Unexpected response from server. Please try again.");
      }
      await res.json();
      setStatus("success");
      document.getElementById("hiring-section")?.scrollIntoView({ behavior: "smooth" });
    } catch (err) {
      console.error("Hire-talent form submission failed:", err);
      setStatus("error");
      document.getElementById("hiring-section")?.scrollIntoView({ behavior: "smooth" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status !== "idle") {
    const isError = status === "error";
    return (
      <div
        data-testid={
          isError ? "card-hiring-form-error" : "card-hiring-form-success"
        }
        className="flex min-h-[300px] w-full flex-col items-center justify-center gap-6 rounded-[24px] bg-white py-16 shadow-[0px_0px_33px_0px_rgba(0,0,0,0.1)]"
      >
        <div
          className={`flex h-[64px] w-[64px] items-center justify-center rounded-full ${isError ? "bg-[#bc0000]" : "bg-[#16a34a]"
            }`}
        >
          {isError ? (
            <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8" aria-hidden="true">
              <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
        <div className="text-center">
          <h3 className="font-['Inter',sans-serif] text-[24px] font-bold text-[#101828]">
            {isError ? "Something Went Wrong" : "Request Submitted!"}
          </h3>
          <p className="mt-2 font-['Inter',sans-serif] text-[14px] lg:text-[16px] text-[#4a5565]">
            {isError
              ? "Your request couldn't be sent. Please try again."
              : "We'll be in touch shortly to discuss your talent needs."}
          </p>
        </div>
        <button
          data-testid="button-submit-another"
          onClick={() => {
            if (isError) {
              setStatus("idle");
            } else {
              setStatus("idle");
              setStep(0);
              setFormData({ ...EMPTY_FORM });
              setErrors({});
            }
          }}
          className="mt-[24px] group inline-flex w-auto items-center justify-center gap-3 rounded-full border-2 border-[#bc0000] bg-[#bc0000] px-[19px] py-[12px] font-['Inter',sans-serif] text-[14px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#be0202] 2xl:text-[16px]"
          style={{ letterSpacing: -0.3125 }}
        >
          {isError ? "Try Again" : "Submit Another Request"}
        </button>
      </div>
    );
  }

  return (
    <div
      data-testid="card-hiring-form"
      className="w-full overflow-hidden rounded-[24px] bg-white shadow-[0px_0px_33px_0px_rgba(0,0,0,0.1)]"
    >
      <div className="flex flex-col lg:flex-row">

        {/* ── Left red gradient panel ──────────────────────────── */}
        <div
          className="flex shrink-0 flex-col rounded-[24px] overflow-hidden gap-[40px] p-[32px] lg:w-[380px] xl:w-[461px]"
          style={{
            background: "linear-gradient(124.92deg, rgb(238,90,62) 0%, rgb(188,0,0) 100%)",
          }}
        >
          {/* Social images row */}
          <div className="flex items-center gap-[12px]">
            {[
              { src: "/figmaAssets/hire-form-main-icon-01.svg", alt: "Social 1" },
              { src: "/figmaAssets/hire-form-main-icon-02.svg", alt: "Social 2" },
              { src: "/figmaAssets/hire-form-main-icon-03.svg", alt: "Social 3" },
            ].map(({ src, alt }) => (
              <img
                key={src}
                src={src}
                alt={alt}
                className="h-[48px] w-[48px] shrink-0 object-cover"
              />
            ))}
          </div>

          {/* Key Considerations */}
          <div className="flex flex-col gap-[16px]">
            <h3
              className="font-['Inter',sans-serif] font-bold text-white text-[22px] sm:text-[28px] lg:text-[30px]"
              style={{ lineHeight: "36px", letterSpacing: 0.3955 }}
            >
              Key Considerations:
            </h3>
            <div className="flex flex-col gap-[16px]">
              {CONSIDERATIONS.map((text, i) => (
                <div key={i} className="flex items-start gap-[12px]">
                  <img
                    src="/figmaAssets/hire-form-check.svg"
                    alt=""
                    aria-hidden="true"
                    className="mt-[2px] h-[20px] w-[20px] shrink-0"
                  />
                  <p
                    className="font-['Inter',sans-serif] font-normal text-[rgba(255,255,255,0.9)] text-[14px] lg:text-[16px]"
                    style={{ lineHeight: "24px", letterSpacing: -0.3125 }}
                  >
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Vertical stepper */}
          <div className="flex flex-col gap-[16px]">
            {STEPS.map((s, i) => {
              const isActive = i === step;
              const isPast = i < step;
              return (
                <div
                  key={`hire-step-${i}`}
                  data-testid={`step-btn-${i + 1}`}
                  className="flex items-center gap-[12px] text-left"
                  aria-current={isActive ? "step" : undefined}
                >
                  <div
                    className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full transition-colors ${isActive
                      ? "bg-white"
                      : isPast
                        ? "bg-[rgba(255,255,255,0.5)]"
                        : "bg-[rgba(255,255,255,0.3)]"
                      }`}
                  >
                    <span
                      className="font-['Inter',sans-serif] font-bold text-[16px] leading-none"
                      style={{
                        color: isActive
                          ? "#bc0000"
                          : isPast
                            ? "rgba(255,255,255,0.95)"
                            : "rgba(255,255,255,0.6)",
                        letterSpacing: -0.3125,
                      }}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <span
                    className="font-['Inter',sans-serif] text-[14px] lg:text-[16px] leading-[24px]"
                    style={{
                      fontWeight: isActive ? 500 : 400,
                      color: isActive
                        ? "#fff"
                        : isPast
                          ? "rgba(255,255,255,0.9)"
                          : "rgba(255,255,255,0.7)",
                      letterSpacing: -0.3125,
                    }}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Right content panel ──────────────────────────────── */}
        <div className="flex flex-1 flex-col gap-[32px] px-[32px] pt-[48px] pb-[32px] md:px-[48px] md:pt-[80px]">

          {/* Progress */}
          <div className="flex flex-col gap-[8px]">
            <div className="flex items-center justify-between">
              <span
                className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#4a5565]"
                style={{ letterSpacing: -0.1504 }}
              >
                Progress
              </span>
              <span
                data-testid="text-progress-pct"
                className="font-['Inter',sans-serif] text-[14px] font-bold text-[#1761ce]"
                style={{ letterSpacing: -0.1504 }}
              >
                {progressPct}%
              </span>
            </div>
            <div className="h-[8px] w-full overflow-hidden rounded-full bg-[#e5e7eb]">
              <div
                data-testid="bar-progress"
                className="h-full rounded-full bg-[#1761ce] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Step heading */}
          <div className="flex flex-col gap-[8px]">
            <h2
              data-testid="text-step-heading"
              className="font-['Inter',sans-serif] font-bold text-[#101828]"
              style={{ fontSize: 24, lineHeight: "32px", letterSpacing: 0.0703 }}
            >
              {step === totalSteps - 1 ? "Almost There!" : "Let's Get Started"}
            </h2>
            <p
              className="font-['Inter',sans-serif] font-normal text-[#4a5565]"
              style={{ fontSize: 16, lineHeight: "24px", letterSpacing: -0.3125 }}
            >
              {STEP_SUBHEADINGS[step]}
            </p>
          </div>

          {/* Fields for current step */}
          <div className="flex flex-col gap-[16px]">
            {STEP_FIELDS[step].map((field) => (
              <div
                key={field.id}
                className="flex flex-col gap-[8px]"
              >
                <div className="flex items-center justify-between gap-[8px]">
                  <label
                    htmlFor={`hire-${field.id}`}
                    className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#364153]"
                    style={{ letterSpacing: -0.1504 }}
                  >
                    {field.label}
                    {field.required && (
                      <span className="ml-[2px] text-[#0a0a0a]"> *</span>
                    )}
                  </label>
                  {field.showCount && field.maxLength && (
                    <span
                      data-testid={`count-hire-${field.id}`}
                      className={`font-['Inter',sans-serif] text-[12px] ${(formData[field.id] ?? "").length > field.maxLength
                        ? "text-red-500"
                        : "text-[#6a7282]"
                        }`}
                    >
                      {(formData[field.id] ?? "").length}/{field.maxLength}
                    </span>
                  )}
                </div>
                {field.textarea ? (
                  <textarea
                    id={`hire-${field.id}`}
                    data-form-field={field.id}
                    data-testid={`input-hire-${field.id}`}
                    placeholder={field.placeholder}
                    value={formData[field.id] ?? ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    maxLength={field.maxLength}
                    className={`w-full resize-none rounded-[14px] border-2 px-[16px] py-[14px] font-['Inter',sans-serif] text-[14px] lg:text-[16px] text-[#0a0a0a] placeholder-[rgba(10,10,10,0.5)] outline-none transition-colors focus:border-[#9ca3af] focus:ring-1 focus:ring-[#9ca3af] ${errors[field.id] ? "border-red-500" : "border-[#e5e7eb]"}`}
                    style={{ letterSpacing: -0.3125, height: 120 }}
                  />
                ) : field.type === "date" ? (
                  <DatePickerInput
                    value={formData[field.id] ?? ""}
                    onChange={(val) => handleChange(field.id, val)}
                    hasError={!!errors[field.id]}
                    dataFormField={field.id}
                    min={field.min ?? todayStr}
                    max={field.id === "startDate" ? maxStartDateStr : field.max}
                    placeholder="Select date"
                  />
                ) : (
                  <input
                    id={`hire-${field.id}`}
                    data-form-field={field.id}
                    data-testid={`input-hire-${field.id}`}
                    type={field.type ?? "text"}
                    placeholder={field.placeholder}
                    value={formData[field.id] ?? ""}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    maxLength={field.maxLength}
                    min={field.min}
                    max={field.max}
                    className={`h-[52px] w-full rounded-[14px] border-2 px-[16px] font-['Inter',sans-serif] text-[14px] lg:text-[16px] text-[#0a0a0a] placeholder-[rgba(10,10,10,0.5)] outline-none transition-colors focus:border-[#9ca3af] focus:ring-1 focus:ring-[#9ca3af] ${errors[field.id] ? "border-red-500" : "border-[#e5e7eb]"}`}
                    style={{ letterSpacing: -0.3125 }}
                  />
                )}
                {errors[field.id] && (
                  <p
                    data-testid={`error-hire-${field.id}`}
                    data-form-error={field.id}
                    className="font-['Inter',sans-serif] text-[12px] text-red-500"
                  >
                    {errors[field.id]}
                  </p>
                )}
              </div>
            ))}

            {step === SKILLS_STEP_INDEX && (
              <div className="flex flex-col gap-[8px]">
                <label
                  className="font-['Inter',sans-serif] text-[14px] font-semibold text-[#364153]"
                  style={{ letterSpacing: -0.1504 }}
                >
                  Years of experience
                  <span className="ml-[2px] text-[#0a0a0a]"> *</span>
                </label>
                <div className="flex flex-col gap-[12px]" data-form-field="yearsOfExperience">
                  {HIRE_TALENT_EXPERIENCE_OPTIONS.map((option) => (
                    <label
                      key={option}
                      htmlFor={`hire-years-${option}`}
                      className="flex cursor-pointer items-center gap-[12px]"
                    >
                      <input
                        id={`hire-years-${option}`}
                        type="checkbox"
                        checked={formData.yearsOfExperience === option}
                        onChange={() => handleExperienceChange(option)}
                        data-testid={`input-hire-years-${option}`}
                        className="size-[16px] cursor-pointer rounded border-[#d1d5db] accent-[#bc0000]"
                      />
                      <span
                        className="font-['Inter',sans-serif] text-[14px] text-[#364153]"
                        style={{ letterSpacing: -0.1504 }}
                      >
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
                {errors.yearsOfExperience && (
                  <p
                    data-testid="error-hire-yearsOfExperience"
                    data-form-error="yearsOfExperience"
                    className="font-['Inter',sans-serif] text-[12px] text-red-500"
                  >
                    {errors.yearsOfExperience}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Navigation row */}
          <div className="mt-auto flex flex-col sm:flex-row items-center justify-between border-t-2 border-[#f3f4f6] pt-[26px]">
            {step > 0 ? (
              <button
                type="button"
                data-testid="button-back"
                onClick={handleBack}
                disabled={isPending}
                className="min-w-[120px] mt-[24px] group gap-3 px-[19px] py-[12px] w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-[#bc0000] bg-white font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-[#bc0000] transition-all duration-200 hover:scale-[1.03] hover:bg-[#bc0000] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-white disabled:hover:text-[#bc0000]"
                style={{ letterSpacing: -0.3125 }}
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {step < totalSteps - 1 ? (
              <button
                type="button"
                data-testid="button-next"
                onClick={handleNext}
                disabled={isPending}
                className="min-w-[120px] mt-[24px] group gap-3 px-[19px] py-[12px] w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-[#bc0000] bg-[#bc0000] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#be0202] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-[#bc0000] disabled:hover:text-white disabled:hover:border-[#bc0000]"
                style={{ letterSpacing: -0.3125 }}
              >
                Next
                <ArrowRight size={18} strokeWidth={2} />
              </button>
            ) : (
              <button
                type="button"
                data-testid="button-submit"
                onClick={handleSubmit}
                disabled={isPending}
                className="min-w-[120px] mt-[24px] group gap-3 px-[19px] py-[12px] w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-[#bc0000] bg-[#bc0000] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium tracking-[-0.3125px] text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#be0202] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-[#bc0000] disabled:hover:text-white disabled:hover:border-[#bc0000]"
                style={{ letterSpacing: -0.3125 }}
              >
                {isPending ? (
                  <>
                    Submitting...
                    <Loader2 size={15} className="animate-spin" />
                  </>
                ) : (
                  "Submit"
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export { HiringProcessForm };

