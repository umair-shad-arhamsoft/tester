"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getPostalCodePlaceholder, validatePostalCodeForCountry } from "@shared/postalCodeValidation";
import {
  getEmailValidationError,
  getLinkedinUrlValidationError,
  getOptionalUrlValidationError,
  getPhoneValidationError,
  normalizeEmail,
} from "@shared/validation";
import { useJoinUsLocations } from "@/data/useJoinUsLocations";
import { JoinUsSelect } from "@/components/JoinUsSelect";
import { scrollToFirstFormError } from "@/lib/form-utils";
import { DatePickerInput } from "@/components/DatePickerInput";
import { ArrowRight, Loader2 } from "lucide-react";

/* ─── Application form steps ────────────────────────────────── */
const STEPS = [
  { label: "Work Experience" },
  { label: "Education" },
  { label: "Address" },
  { label: "Personal Details" },
];

const STEP_SUBHEADINGS = [
  "Tell us about your work history",
  "Tell us about your education",
  "Where are you located?",
  "How can we reach you?",
];

const CONSIDERATIONS = [
  "Provide accurate information to speed up the review process.",
  "Your CV/resume greatly improves your chances of selection.",
];

const MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024;

const PROFILE_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const RESUME_EXTENSIONS = new Set(["pdf", "doc", "docx"]);

const RESUME_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function formatMaxFileSize(): string {
  return "10 MB";
}

function validateProfilePicture(file: File | null): string | undefined {
  if (!file) return "Profile picture is required.";
  if (!PROFILE_IMAGE_TYPES.has(file.type)) {
    return "Profile picture must be a JPG, PNG, WEBP, or GIF image.";
  }
  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return `Profile picture must be ${formatMaxFileSize()} or smaller.`;
  }
  return undefined;
}

function validateResume(file: File | null): string | undefined {
  if (!file) return "Resume is required.";
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  const hasValidType =
    RESUME_MIME_TYPES.has(file.type) || RESUME_EXTENSIONS.has(extension);
  if (!hasValidType) {
    return "Resume must be a PDF, DOC, or DOCX file.";
  }
  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return `Resume must be ${formatMaxFileSize()} or smaller.`;
  }
  return undefined;
}

const END_BEFORE_START_MSG = "End date cannot be before start date.";

function getEndDateRangeError(
  startDate: string,
  endDate: string,
): string | undefined {
  if (startDate && endDate && endDate < startDate) {
    return END_BEFORE_START_MSG;
  }
  return undefined;
}

const ROLE_OPTIONS = [
  "Software Engineer",
  "Project Manager",
  "UI/UX Designer",
  "Business Analyst",
  "DevOps Engineer",
  "IT Recruiter",
  "Marketing Manager",
  "Data Scientist",
  "Other",
];

const ROLE_SELECT_OPTIONS = ROLE_OPTIONS.map((role) => ({
  value: role,
  label: role,
}));

interface FileUploadFieldProps {
  id: string;
  accept: string;
  file: File | null;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const FileUploadField = ({
  id,
  accept,
  file,
  error,
  onChange,
}: FileUploadFieldProps): JSX.Element => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <div className="flex items-center gap-4">
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={accept}
          className="sr-only"
          onChange={onChange}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="shrink-0 rounded-full border-2 border-[#bc0000] bg-[#bc0000] px-[16px] py-[10px] font-['Inter',sans-serif] text-[14px] font-medium text-white transition-all duration-200 hover:bg-transparent hover:text-[#bc0000]"
        >
          Choose File
        </button>
        {file && (
          <span
            className="min-w-0 truncate font-['Inter',sans-serif] text-[14px] text-[#6a7282]"
            title={file.name}
          >
            {file.name}
          </span>
        )}
      </div>
      {error && (
        <p
          className="font-['Inter',sans-serif] text-[12px] text-red-500"
          data-form-error={id}
        >
          {error}
        </p>
      )}
    </>
  );
};

/* ─── ApplicationForm ───────────────────────────────────────── */
const STEP_FIELD_IDS = [
  ["jobTitle", "currentRole", "otherRole", "company", "startDate", "endDate"],
  ["university", "degree", "graduationYear"],
  ["street", "zipCode", "city", "state", "country"],
  ["profilePicture", "phone", "personalEmail", "linkedinUrl", "portfolioUrl", "resume"],
];

const EMPTY_FORM = {
  jobTitle: "",
  currentRole: "",
  otherRole: "",
  company: "",
  startDate: "",
  endDate: "",
  university: "",
  degree: "",
  graduationYear: "",
  street: "",
  zipCode: "",
  city: "",
  state: "",
  country: "",
  countryCode: "",
  phone: "",
  personalEmail: "",
  linkedinUrl: "",
  portfolioUrl: "",
  additionalText: "",
};

const ApplicationForm = (): JSX.Element => {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [currentlyWorkHere, setCurrentlyWorkHere] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [profilePicture, setProfilePicture] = useState<File | null>(null);
  const [resume, setResume] = useState<File | null>(null);
  const [formData, setFormData] = useState({ ...EMPTY_FORM });

  const totalSteps = STEPS.length;
  const todayStr = new Date().toISOString().split("T")[0];

  const [isPending, setIsPending] = useState(false);

  const validateStep = (stepIndex: number): Record<string, string> => {
    const errs: Record<string, string> = {};

    if (stepIndex === 0) {
      if (!formData.jobTitle.trim()) errs.jobTitle = "Title is required.";
      if (!formData.currentRole) errs.currentRole = "Please select a current role.";
      else if (formData.currentRole === "Other") {
        if (!formData.otherRole.trim()) errs.otherRole = "Please specify your role.";
        else if (formData.otherRole.trim().length > 100) {
          errs.otherRole = "Role cannot exceed 100 characters.";
        }
      }
      if (!formData.company.trim()) errs.company = "Company is required.";
      else if (formData.company.trim().length > 150) {
        errs.company = "Company cannot exceed 150 characters.";
      }
      if (!formData.startDate) errs.startDate = "Start date is required.";
      else if (formData.startDate > todayStr) {
        errs.startDate = "Start date cannot be in the future.";
      }
      if (!currentlyWorkHere && !formData.endDate) errs.endDate = "End date is required.";
      else if (!currentlyWorkHere && formData.endDate > todayStr) {
        errs.endDate = "End date cannot be in the future.";
      } else if (
        !currentlyWorkHere &&
        formData.startDate &&
        formData.endDate &&
        formData.endDate < formData.startDate
      ) {
        errs.endDate = END_BEFORE_START_MSG;
      }
    }

    if (stepIndex === 1) {
      if (!formData.university.trim()) errs.university = "University / College is required.";
      else if (formData.university.trim().length > 150) {
        errs.university = "University cannot exceed 150 characters.";
      }
      if (!formData.degree.trim()) errs.degree = "Degree / Specialization is required.";
      else if (formData.degree.trim().length > 100) {
        errs.degree = "Degree cannot exceed 100 characters.";
      }
      if (!formData.graduationYear.trim()) errs.graduationYear = "Graduation year is required.";
      else if (!/^\d{4}$/.test(formData.graduationYear.trim())) errs.graduationYear = "Enter a valid 4-digit year.";
    }

    if (stepIndex === 2) {
      if (!formData.street.trim()) errs.street = "Street is required.";
      else if (formData.street.trim().length > 150) {
        errs.street = "Street cannot exceed 150 characters.";
      }
      const zipResult = validatePostalCodeForCountry(
        formData.countryCode || undefined,
        formData.zipCode,
      );
      if (!zipResult.valid) {
        errs.zipCode = zipResult.message;
      }
      if (!formData.country) errs.country = "Please select a country.";
      if (!formData.state) errs.state = "Please select a state / province.";
    }

    if (stepIndex === 3) {
      if (!profilePicture) {
        errs.profilePicture = "Profile picture is required.";
      } else if (!profilePicture.type.startsWith("image/")) {
        errs.profilePicture = "Only image files are allowed (JPG, PNG, etc.).";
      }
      const profilePictureError = validateProfilePicture(profilePicture);
      if (profilePictureError) errs.profilePicture = profilePictureError;

      const resumeError = validateResume(resume);
      if (resumeError) errs.resume = resumeError;

      const phoneError = getPhoneValidationError(formData.phone);
      if (phoneError) errs.phone = phoneError;
      const personalEmailError = getEmailValidationError(formData.personalEmail);
      if (personalEmailError) errs.personalEmail = personalEmailError;
      const linkedinUrlError = getLinkedinUrlValidationError(formData.linkedinUrl);
      if (linkedinUrlError) errs.linkedinUrl = linkedinUrlError;
      const portfolioUrlError = getOptionalUrlValidationError(formData.portfolioUrl);
      if (portfolioUrlError) errs.portfolioUrl = portfolioUrlError;
      if (!resume) {
        errs.resume = "Resume is required.";
      } else {
        const ext = resume.name.split(".").pop()?.toLowerCase() ?? "";
        if (!["pdf", "doc", "docx"].includes(ext)) errs.resume = "Only PDF, DOC, or DOCX files are allowed.";
      }
    }

    return errs;
  };

  const progressPct = isPending ? 100 : Math.round((step / totalSteps) * 100);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const nextValue = name === "zipCode" ? value.slice(0, 12) : value;

    setFormData((prev) => ({ ...prev, [name]: nextValue }));

    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleNext = () => {
    const stepErrors = validateStep(step);
    if (step === 2) validateCity(stepErrors);
    if (Object.keys(stepErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepErrors }));
      scrollToFirstFormError(stepErrors, STEP_FIELD_IDS[step]);
      return;
    }
    if (step < totalSteps - 1) setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (isPending) return;
    if (step > 0) setStep((s) => s - 1);
  };

  const handleProfilePictureChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0] ?? null;
    const error = validateProfilePicture(file);

    if (error && file) {
      setErrors((prev) => ({ ...prev, profilePicture: error }));
      e.target.value = "";
      return;
    }

    setProfilePicture(file);
    setErrors((prev) => {
      const next = { ...prev };
      if (error) next.profilePicture = error;
      else delete next.profilePicture;
      return next;
    });
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    const error = validateResume(file);

    if (error && file) {
      setErrors((prev) => ({ ...prev, resume: error }));
      e.target.value = "";
      return;
    }

    setResume(file);
    setErrors((prev) => {
      const next = { ...prev };
      if (error) next.resume = error;
      else delete next.resume;
      return next;
    });
  };

  const handleSubmit = () => {
    if (isPending) return;
    const allErrors: Record<string, string> = {};
    for (let i = 0; i < totalSteps; i++) {
      Object.assign(allErrors, validateStep(i));
      if (i === 2) validateCity(allErrors);
    }
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      const firstBadStep = STEP_FIELD_IDS.findIndex((ids) =>
        ids.some((id) => allErrors[id]),
      );
      if (firstBadStep >= 0) setStep(firstBadStep);
      const orderedFields = STEP_FIELD_IDS.flat();
      scrollToFirstFormError(allErrors, orderedFields, firstBadStep >= 0 ? 250 : 100);
      return;
    }
    setErrors({});
    const payload = new FormData();
    Object.entries(formData).forEach(([k, v]) => {
      if (k === "currentRole") {
        payload.append("currentRole", formData.currentRole === "Other" ? formData.otherRole : formData.currentRole);
      } else if (k !== "otherRole") {
        payload.append(k, k === "personalEmail" ? normalizeEmail(v) : v);
      }
    });
    payload.append("currentlyWorkHere", String(currentlyWorkHere));
    if (profilePicture) payload.append("profilePicture", profilePicture);
    if (resume) payload.append("resume", resume);
    setIsPending(true);
    fetch("/api/join-us", {
      method: "POST",
      body: payload,
      credentials: "include",
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(await res.text());
        setStatus("success");
        document.getElementById("application-section")?.scrollIntoView({ behavior: "smooth" });
      })
      .catch(() => {
        setStatus("error");
        document.getElementById("application-section")?.scrollIntoView({ behavior: "smooth" });
      })
      .finally(() => setIsPending(false));
  };

  const getInputCls = (field: string) =>
    `h-[52px] w-full rounded-[14px] border-2 px-[16px] font-['Inter',sans-serif] text-[16px] text-[#0a0a0a] placeholder-[rgba(10,10,10,0.5)] outline-none transition-colors focus:border-[#9ca3af] focus:ring-1 focus:ring-[#9ca3af] ${errors[field] ? "border-red-500" : "border-[#e5e7eb]"}`;
  const filePickerBtnCls =
    "shrink-0 cursor-pointer inline-flex items-center justify-center rounded-full border-2 border-[#bc0000] bg-[#bc0000] px-[16px] py-[7px] 2xl:py-[8px] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium text-white tracking-[-0.3125px] transition-all duration-200 hover:scale-[1.03] hover:bg-white hover:text-[#be0202]";
  const labelCls =
    "font-['Inter',sans-serif] text-[14px] font-semibold text-[#364153]";
  const errCls = "font-['Inter',sans-serif] text-[12px] text-red-500";
  const req = <span className="ml-[2px] text-[#0a0a0a]"> *</span>;
  const FieldError = ({ field }: { field: string }) =>
    errors[field] ? (
      <p className={errCls} data-form-error={field}>{errors[field]}</p>
    ) : null;

  const {
    countrySelectOptions,
    stateSelectOptions,
    citySelectOptions,
    loadingCountries,
    loadingStates,
    loadingCities,
    countriesError,
    statesError,
    citiesError,
    getCountryIso2,
    loadCountries,
    loadStates,
    loadCities,
    hasNoCities,
  } = useJoinUsLocations(formData.country, formData.state, step >= 2);
  const validateCity = (errs: Record<string, string>) => {
    if (!hasNoCities && !formData.city) {
      errs.city = "Please select a city.";
    }
  };

  useEffect(() => {
    if (!hasNoCities) return;
    setErrors((prev) => {
      if (!prev.city) return prev;
      const next = { ...prev };
      delete next.city;
      return next;
    });
  }, [hasNoCities]);

  const handleSelectChange = useCallback((name: string, value: string) => {
    setFormData((prev) => {
      if (name === "country") {
        return {
          ...prev,
          country: value,
          countryCode: getCountryIso2(value) ?? "",
          state: "",
          city: "",
          zipCode: "",
        };
      }
      if (name === "state") {
        return { ...prev, state: value, city: "" };
      }
      return { ...prev, [name]: value };
    });

    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      if (name === "country") {
        delete next.state;
        delete next.city;
        delete next.zipCode;
      } else if (name === "state") {
        delete next.city;
      }
      return next;
    });
  }, [getCountryIso2]);

  const zipPlaceholder = getPostalCodePlaceholder(formData.countryCode);

  if (status !== "idle") {
    const isError = status === "error";
    return (
      <div className="flex min-h-[300px] w-full flex-col items-center justify-center gap-6 rounded-[24px] bg-white py-16 shadow-[0px_0px_33px_0px_rgba(0,0,0,0.1)]">
        <div className={`flex h-[64px] w-[64px] items-center justify-center rounded-full ${isError ? "bg-[#bc0000]" : "bg-[#16a34a]"}`}>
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
            {isError ? "Something Went Wrong" : "Application Sent!"}
          </h3>
          <p className="mt-2 font-['Inter',sans-serif] text-[14px] lg:text-[16px] text-[#4a5565]">
            {isError
              ? "Your application couldn't be sent. Please try again."
              : "We'll review your application and be in touch soon."}
          </p>
        </div>
        <button
          onClick={() => {
            if (isError) {
              setStatus("idle");
            } else {
              setStatus("idle");
              setStep(0);
              setCurrentlyWorkHere(false);
              setProfilePicture(null);
              setResume(null);
              setFormData({ ...EMPTY_FORM });
              setErrors({});
            }
          }}
          className="mt-[24px] group inline-flex w-auto items-center justify-center gap-3 rounded-full border-2 border-[#bc0000] bg-[#bc0000] px-[19px] py-[12px] font-['Inter',sans-serif] text-[14px] font-medium text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#be0202]"
          style={{ letterSpacing: -0.3125 }}
        >
          {isError ? "Try Again" : "Submit Another Application"}
        </button>
      </div>
    );
  }

  return (
    <div
      data-testid="card-application-form"
      className="w-full rounded-[24px] bg-white shadow-[0px_0px_33px_0px_rgba(0,0,0,0.1)]"
    >
      <div className="flex flex-col lg:flex-row">

        {/* ── Left red gradient panel ──────────────────────────── */}
        <div
          className="flex shrink-0 flex-col gap-[40px] rounded-[24px] overflow-hidden p-[32px] lg:w-[380px] xl:w-[461px]"
          style={{
            background: "linear-gradient(124.92deg, rgb(238,90,62) 0%, rgb(188,0,0) 100%)",
          }}
        >
          {/* Icon row */}
          <div className="flex items-center gap-[12px]">
            {[
              { src: "/figmaAssets/hire-form-main-icon-01.svg", alt: "Icon 1" },
              { src: "/figmaAssets/hire-form-main-icon-02.svg", alt: "Icon 2" },
              { src: "/figmaAssets/hire-form-main-icon-03.svg", alt: "Icon 3" },
            ].map(({ src, alt }) => (
              <img key={src} src={src} alt={alt} className="h-[48px] w-[48px] shrink-0 object-cover" />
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
                  key={`join-step-${i}`}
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
                        color: isActive ? "#bc0000" : isPast ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.6)",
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
                      color: isActive ? "#fff" : isPast ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.7)",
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

          {/* ── Step 1: Work Experience ── */}
          {step === 0 && (
            <div className="flex flex-col gap-[16px]">
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>Title {req}</label>
                <input name="jobTitle" type="text" placeholder="e.g. Senior Developer" value={formData.jobTitle} onChange={handleChange} className={getInputCls("jobTitle")} style={{ letterSpacing: -0.3125 }} />
                <FieldError field="jobTitle" />
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>Current Role {req}</label>
                <JoinUsSelect
                  value={formData.currentRole}
                  dataFormField="currentRole"
                  options={ROLE_SELECT_OPTIONS}
                  placeholder="Select Current Role"
                  hasError={!!errors.currentRole}
                  onValueChange={(value) => {
                    handleSelectChange("currentRole", value);
                    if (value !== "Other") {
                      setFormData((prev) => ({ ...prev, otherRole: "" }));
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.otherRole;
                        return next;
                      });
                    }
                  }}
                />
                <FieldError field="currentRole" />
                {formData.currentRole === "Other" && (
                  <div className="flex flex-col gap-[8px]">
                    <input
                      name="otherRole"
                      type="text"
                      placeholder="Please specify your role"
                      value={formData.otherRole}
                      onChange={handleChange}
                      className={getInputCls("otherRole")}
                      style={{ letterSpacing: -0.3125 }}
                    />
                    <FieldError field="otherRole" />
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>Company {req}</label>
                <input name="company" type="text" placeholder="Company Inc." value={formData.company} onChange={handleChange} className={getInputCls("company")} style={{ letterSpacing: -0.3125 }} />
                <FieldError field="company" />
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="currently-work-here"
                  type="checkbox"
                  checked={currentlyWorkHere}
                  onChange={(e) => {
                    setCurrentlyWorkHere(e.target.checked);
                    if (e.target.checked) {
                      setErrors((prev) => { const next = { ...prev }; delete next.endDate; return next; });
                    }
                  }}
                  className="h-4 w-4 cursor-pointer rounded border-[#d1d5db] accent-[#bc0000]"
                />
                <label htmlFor="currently-work-here" className="cursor-pointer font-['Inter',sans-serif] text-[13px] text-[#374151]">
                  Currently work here
                </label>
              </div>
              <div className={`grid grid-cols-1 gap-4 ${currentlyWorkHere ? "" : "sm:grid-cols-2"}`}>
                <div className="flex flex-col gap-[8px]">
                  <label className={labelCls}>Start Date {req}</label>
                  <DatePickerInput
                    value={formData.startDate}
                    onChange={(val) => {
                      setFormData((prev) => ({ ...prev, startDate: val }));
                      setErrors((prev) => {
                        const next = { ...prev };
                        delete next.startDate;

                        if (!currentlyWorkHere && formData.endDate) {
                          const rangeError = getEndDateRangeError(val, formData.endDate);
                          if (rangeError) {
                            next.endDate = rangeError;
                          } else if (prev.endDate === END_BEFORE_START_MSG) {
                            delete next.endDate;
                          }
                        }

                        return next;
                      });
                    }}
                    dataFormField="startDate"
                    hasError={!!errors.startDate}
                    max={todayStr}
                    placeholder="Select start date"
                    inputClassName={getInputCls("startDate")}
                  />
                  <FieldError field="startDate" />
                </div>
                {!currentlyWorkHere && (
                  <div className="flex flex-col gap-[8px]">
                    <label className={labelCls}>End Date {req}</label>
                    <DatePickerInput
                      value={formData.endDate}
                      onChange={(val) => {
                        setFormData((prev) => ({ ...prev, endDate: val }));
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.endDate;

                          const rangeError = getEndDateRangeError(formData.startDate, val);
                          if (rangeError) {
                            next.endDate = rangeError;
                          }

                          return next;
                        });
                      }}
                      dataFormField="endDate"
                      hasError={!!errors.endDate}
                      max={todayStr}
                      placeholder="Select end date"
                      inputClassName={getInputCls("endDate")}
                    />
                    <FieldError field="endDate" />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── Step 2: Education ── */}
          {step === 1 && (
            <div className="flex flex-col gap-[16px]">
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>University / College {req}</label>
                <input name="university" type="text" placeholder="Stanford" value={formData.university} onChange={handleChange} className={getInputCls("university")} style={{ letterSpacing: -0.3125 }} />
                <FieldError field="university" />
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>Degree / Specialization {req}</label>
                <input name="degree" type="text" placeholder="BS Computer Science" value={formData.degree} onChange={handleChange} className={getInputCls("degree")} style={{ letterSpacing: -0.3125 }} />
                <FieldError field="degree" />
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>Graduation Year {req}</label>
                <input name="graduationYear" type="text" placeholder="e.g. 2020" value={formData.graduationYear} onChange={handleChange} className={getInputCls("graduationYear")} style={{ letterSpacing: -0.3125 }} />
                <FieldError field="graduationYear" />
              </div>
            </div>
          )}

          {/* ── Step 3: Address ── */}
          {step === 2 && (
            <div className="flex flex-col gap-[16px]">
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>Street {req}</label>
                <input name="street" type="text" placeholder="Street Name / No." value={formData.street} onChange={handleChange} className={getInputCls("street")} style={{ letterSpacing: -0.3125 }} />
                <FieldError field="street" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-[8px]">
                  <label className={labelCls}>Country {req}</label>
                  <JoinUsSelect
                    value={formData.country}
                    dataFormField="country"
                    options={countrySelectOptions}
                    placeholder="Select Country"
                    loading={loadingCountries}
                    hasError={!!errors.country}
                    onOpenAttempt={loadCountries}
                    onValueChange={(value) => handleSelectChange("country", value)}
                  />
                  {errors.country && (
                    <p className={errCls} data-form-error="country">
                      {errors.country}
                    </p>
                  )}
                  {countriesError && (
                    <p className={errCls} data-form-error="country">
                      {countriesError}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-[8px]">
                  <label className={labelCls}>State / Province {req}</label>
                  <JoinUsSelect
                    key={`state-${formData.country}`}
                    value={formData.state}
                    dataFormField="state"
                    options={stateSelectOptions}
                    placeholder="Select State / Province"
                    loading={loadingStates}
                    disabled={!formData.country}
                    hasError={!!errors.state}
                    onOpenAttempt={loadStates}
                    onValueChange={(value) => handleSelectChange("state", value)}
                  />
                  {errors.state && (
                    <p className={errCls} data-form-error="state">
                      {errors.state}
                    </p>
                  )}
                  {statesError && (
                    <p className={errCls} data-form-error="state">
                      {statesError}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-[8px]">
                  <label className={labelCls}>City{hasNoCities ? null : req}</label>
                  <JoinUsSelect
                    key={`city-${formData.country}-${formData.state}`}
                    value={formData.city}
                    dataFormField="city"
                    options={citySelectOptions}
                    placeholder="Select City"
                    loading={loadingCities}
                    disabled={!formData.state}
                    hasError={!hasNoCities && !!errors.city}
                    emptyOptionsMessage={
                      hasNoCities ? "No cities found" : undefined
                    }
                    onOpenAttempt={loadCities}
                    onValueChange={(value) => handleSelectChange("city", value)}
                  />
                  {!hasNoCities && errors.city && (
                    <p className={errCls} data-form-error="city">
                      {errors.city}
                    </p>
                  )}
                  {citiesError && (
                    <p className={errCls} data-form-error="city">
                      {citiesError}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-[8px]">
                  <label className={labelCls}>Zip / Postal Code</label>
                  <input
                    name="zipCode"
                    type="text"
                    placeholder={zipPlaceholder}
                    maxLength={12}
                    value={formData.zipCode}
                    onChange={handleChange}
                    className={getInputCls("zipCode")}
                    style={{ letterSpacing: -0.3125 }}
                  />
                  <FieldError field="zipCode" />
                </div>
              </div>
            </div>
          )}

          {/* ── Step 4: Personal Details ── */}
          {step === 3 && (
            <div className="flex flex-col gap-[16px]">
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>Profile Picture {req}</label>
                <div className="flex items-center gap-3" data-form-field="profilePicture">
                  <label htmlFor="profilePicture-input" className={filePickerBtnCls}>
                    Choose File
                  </label>
                  <span className="truncate font-['Inter',sans-serif] text-[14px] text-[#6a7282]">
                    {profilePicture ? profilePicture.name : "No file chosen"}
                  </span>
                  <input
                    id="profilePicture-input"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      setProfilePicture(file);
                      if (file) {
                        if (!file.type.startsWith("image/")) {
                          setErrors((prev) => ({ ...prev, profilePicture: "Only image files are allowed (JPG, PNG, etc.)." }));
                        } else {
                          setErrors((prev) => { const next = { ...prev }; delete next.profilePicture; return next; });
                        }
                      }
                    }}
                  />
                </div>
                <FieldError field="profilePicture" />
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>Phone Number {req}</label>
                <div className="relative">
                  <input name="phone" type="tel" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleChange} className={getInputCls("phone")} style={{ letterSpacing: -0.3125 }} />
                  {/* <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[18px]">🇺🇸</span> */}
                </div>
                <FieldError field="phone" />
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>Personal Email {req}</label>
                <input name="personalEmail" type="email" placeholder="name@company.com" value={formData.personalEmail} onChange={handleChange} className={getInputCls("personalEmail")} style={{ letterSpacing: -0.3125 }} />
                <FieldError field="personalEmail" />
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>LinkedIn Profile URL {req}</label>
                <input name="linkedinUrl" type="text" placeholder="https://www.linkedin.com/in/..." value={formData.linkedinUrl} onChange={handleChange} className={getInputCls("linkedinUrl")} style={{ letterSpacing: -0.3125 }} />
                <FieldError field="linkedinUrl" />
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>Portfolio / Website URL</label>
                <input name="portfolioUrl" type="text" placeholder="https://www.example.com" value={formData.portfolioUrl} onChange={handleChange} className={getInputCls("portfolioUrl")} style={{ letterSpacing: -0.3125 }} />
                <FieldError field="portfolioUrl" />
              </div>
              <div className="flex flex-col gap-[8px]">
                <label className={labelCls}>Upload Resume {req}</label>
                <div className="flex items-center gap-3" data-form-field="resume">
                  <label htmlFor="resume-input" className={filePickerBtnCls}>
                    Choose File
                  </label>
                  <span className="truncate font-['Inter',sans-serif] text-[14px] text-[#6a7282]">
                    {resume ? resume.name : "No file chosen"}
                  </span>
                  <input
                    id="resume-input"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      setResume(file);
                      if (file) {
                        const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
                        if (!["pdf", "doc", "docx"].includes(ext)) {
                          setErrors((prev) => ({ ...prev, resume: "Only PDF, DOC, or DOCX files are allowed." }));
                        } else {
                          setErrors((prev) => { const next = { ...prev }; delete next.resume; return next; });
                        }
                      }
                    }}
                  />
                </div>
                <FieldError field="resume" />
              </div>
              <div className="flex flex-col gap-[8px]">
                <div className="flex items-center justify-between">
                  <label className={labelCls}>Additional Notes</label>
                  <span
                    className={`font-['Inter',sans-serif] text-[12px] ${formData.additionalText.length > 1000 ? "text-red-500" : "text-[#6a7282]"}`}
                  >
                    {formData.additionalText.length}/1000
                  </span>
                </div>
                <textarea
                  name="additionalText"
                  placeholder="Anything else you'd like us to know…"
                  value={formData.additionalText}
                  onChange={handleChange}
                  maxLength={1000}
                  className={`w-full resize-none rounded-[14px] border-2 px-[16px] py-[14px] font-['Inter',sans-serif] text-[14px] lg:text-[16px] text-[#0a0a0a] placeholder-[rgba(10,10,10,0.5)] outline-none transition-colors focus:border-[#9ca3af] focus:ring-1 focus:ring-[#9ca3af] border-[#e5e7eb]`}
                  style={{ letterSpacing: -0.3125, height: 120 }}
                />
              </div>
            </div>
          )}

          {/* Navigation row */}
          <div className="mt-auto flex flex-col sm:flex-row items-center justify-between border-t-2 border-[#f3f4f6] pt-[26px]">
            {step > 0 ? (
              <button
                type="button"
                data-testid="button-back"
                onClick={handleBack}
                disabled={isPending}
                className="min-w-[120px] mt-[24px] group gap-3 px-[19px] py-[12px] w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-[#bc0000] bg-white font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium text-[#bc0000] transition-all duration-200 hover:scale-[1.03] hover:bg-[#bc0000] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:bg-white disabled:hover:text-[#bc0000]"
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
                className="min-w-[120px] mt-[24px] group gap-3 px-[19px] py-[12px] w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-[#bc0000] bg-[#bc0000] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#be0202]"
                style={{ letterSpacing: -0.3125 }}
              >
                Next
                <ArrowRight size={18} strokeWidth={2} />
              </button>
            ) : (
              <button
                type="button"
                data-testid="button-submit-application"
                onClick={handleSubmit}
                disabled={isPending}
                className="min-w-[120px] mt-[24px] group gap-3 px-[19px] py-[12px] w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-[#bc0000] bg-[#bc0000] font-['Inter',sans-serif] text-[14px] 2xl:text-[16px] font-medium text-white transition-all duration-200 hover:scale-[1.03] hover:bg-transparent hover:text-[#be0202] disabled:opacity-50"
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

export { ApplicationForm };
