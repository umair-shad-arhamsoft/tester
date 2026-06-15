import { z } from "zod";

const NAME_PATTERN = /^[A-Za-zÀ-ÿ'. -]+$/;

const nameSchema = z
  .string()
  .trim()
  .min(2, "Name must be between 2 and 100 characters.")
  .max(100, "Name must be between 2 and 100 characters.")
  .regex(
    NAME_PATTERN,
    "Name may only contain letters, spaces, hyphens, apostrophes and periods.",
  );

export const EMAIL_MAX_LENGTH = 254;

export const EMAIL_MAX_LENGTH_MESSAGE =
  "The email should not exceed 254 characters.";

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Please enter a valid email address.")
  .max(EMAIL_MAX_LENGTH, EMAIL_MAX_LENGTH_MESSAGE)
  .email("Please enter a valid email address.");

export function getEmailValidationError(value: string): string | undefined {
  const result = emailSchema.safeParse(value);
  if (result.success) return undefined;
  return result.error.issues[0]?.message;
}

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

const PHONE_PATTERN = /^[0-9\s()+-]+$/;
const PHONE_FORMAT_MESSAGE =
  "Only digits, spaces, +, -, and parentheses are allowed.";
const PHONE_LENGTH_MESSAGE =
  "Number should be between 7 and 20 characters";

export const PHONE_MAX_LENGTH = 20;

export const hasAllowedPhoneCharacters = (value: string) =>
  PHONE_PATTERN.test(value);

export const hasValidPhoneLength = (value: string) => {
  const digitCount = value.replace(/\D/g, "").length;
  return value.length <= PHONE_MAX_LENGTH && digitCount >= 7;
};

export const phoneSchema = z
  .string()
  .trim()
  .min(1, "Phone number is required.")
  .refine(hasAllowedPhoneCharacters, PHONE_FORMAT_MESSAGE)
  .refine(hasValidPhoneLength, PHONE_LENGTH_MESSAGE);

export const optionalPhoneSchema = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : undefined))
  .refine(
    (value) => value === undefined || hasAllowedPhoneCharacters(value),
    PHONE_FORMAT_MESSAGE,
  )
  .refine(
    (value) => value === undefined || hasValidPhoneLength(value),
    PHONE_LENGTH_MESSAGE,
  );

export function getPhoneValidationError(
  value: string,
  { required = true }: { required?: boolean } = {},
): string | undefined {
  const schema = required ? phoneSchema : optionalPhoneSchema;
  const result = schema.safeParse(value);
  if (result.success) return undefined;
  return result.error.issues[0]?.message;
}

export const URL_MAX_LENGTH = 2048;

export const URL_MAX_LENGTH_MESSAGE =
  "The URL should not exceed 2048 characters.";

export const URL_INVALID_MESSAGE = "Please enter a valid URL.";

export const LINKEDIN_URL_INVALID_MESSAGE =
  "Please enter a valid LinkedIn profile URL.";

const ALLOWED_URL_PROTOCOLS = new Set(["http:", "https:"]);

export function isValidHttpUrl(value: string): boolean {
  if (!value || /\s/.test(value)) return false;
  try {
    const url = new URL(value);
    return ALLOWED_URL_PROTOCOLS.has(url.protocol) && url.hostname.length > 0;
  } catch {
    return false;
  }
}

export function isLinkedInHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/\.$/, "");
  return host === "linkedin.com" || host.endsWith(".linkedin.com");
}

export function isLinkedInUrl(value: string): boolean {
  if (!isValidHttpUrl(value)) return false;
  try {
    return isLinkedInHost(new URL(value).hostname);
  } catch {
    return false;
  }
}

const httpHttpsUrlSchema = z
  .string()
  .refine((value) => !/\s/.test(value), URL_INVALID_MESSAGE)
  .refine(isValidHttpUrl, URL_INVALID_MESSAGE);

const linkedInProfileUrlSchema = httpHttpsUrlSchema.refine(
  isLinkedInUrl,
  LINKEDIN_URL_INVALID_MESSAGE,
);

export const linkedinUrlSchema = z
  .string()
  .trim()
  .min(1, "LinkedIn URL is required.")
  .max(URL_MAX_LENGTH, URL_MAX_LENGTH_MESSAGE)
  .pipe(linkedInProfileUrlSchema);

export const optionalUrlSchema = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : undefined))
  .refine(
    (value) => value === undefined || value.length <= URL_MAX_LENGTH,
    URL_MAX_LENGTH_MESSAGE,
  )
  .refine(
    (value) =>
      value === undefined || (!/\s/.test(value) && isValidHttpUrl(value)),
    URL_INVALID_MESSAGE,
  );

export function getLinkedinUrlValidationError(
  value: string,
): string | undefined {
  const result = linkedinUrlSchema.safeParse(value);
  if (result.success) return undefined;
  return result.error.issues[0]?.message;
}

export function getOptionalUrlValidationError(
  value: string,
): string | undefined {
  const result = optionalUrlSchema.safeParse(value);
  if (result.success) return undefined;
  return result.error.issues[0]?.message;
}

export const contactEnquirySchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: optionalPhoneSchema,
  message: z
    .string()
    .trim()
    .min(1, "Message is required.")
    .max(1000, "Message cannot exceed 1000 characters."),
});

export type ContactEnquiry = z.infer<typeof contactEnquirySchema>;

export const HIRE_TALENT_EXPERIENCE_OPTIONS = [
  "0-2 Years (Junior)",
  "3-4 years (Intermediate)",
  "5+ years (Senior)",
] as const;

export type HireTalentExperienceOption =
  (typeof HIRE_TALENT_EXPERIENCE_OPTIONS)[number];

export const hireTalentEnquirySchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
  role: z
    .string()
    .trim()
    .min(2, "Job role must be at least 2 characters.")
    .max(100, "Job role cannot exceed 100 characters."),
  skills: z
    .string()
    .trim()
    .min(1, "Tech skills are required.")
    .max(500, "Tech skills cannot exceed 500 characters."),
  yearsOfExperience: z
    .string()
    .trim()
    .refine(
      (value): value is HireTalentExperienceOption =>
        HIRE_TALENT_EXPERIENCE_OPTIONS.includes(
          value as HireTalentExperienceOption,
        ),
      { message: "This field is required." },
    ),
  availability: z
    .string()
    .trim()
    .min(1, "Availability is required.")
    .max(50, "Availability cannot exceed 50 characters."),
  hours: z
    .string()
    .trim()
    .min(1, "Hours per week is required.")
    .refine((value) => {
      const n = Number(value);
      return /^\d+$/.test(value) && n >= 1 && n <= 168;
    }, "Hours per week must be between 1 and 168."),
  startDate: z
    .string()
    .trim()
    .min(1, "Please select a valid future start date.")
    .refine((value) => {
      const date = new Date(`${value}T00:00:00`);
      if (Number.isNaN(date.getTime())) return false;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return date.getTime() >= today.getTime();
    }, "Please select a valid future start date."),
  company: z
    .string()
    .trim()
    .min(1, "Company name is required.")
    .max(150, "Company name cannot exceed 150 characters."),
  notes: z
    .string()
    .trim()
    .max(1000, "Additional notes cannot exceed 1000 characters.")
    .optional()
    .transform((value) => (value ? value : undefined)),
});

export type HireTalentEnquiry = z.infer<typeof hireTalentEnquirySchema>;

const isNotFutureDate = (value: string) => {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date.getTime() <= today.getTime();
};

const joinUsApplicationBaseSchema = z.object({
  jobTitle: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters.")
    .max(100, "Title cannot exceed 100 characters."),
  currentRole: z
    .string()
    .trim()
    .min(1, "Current role is required.")
    .max(100, "Role cannot exceed 100 characters."),
  company: z
    .string()
    .trim()
    .min(1, "Company is required.")
    .max(150, "Company cannot exceed 150 characters."),
  startDate: z
    .string()
    .trim()
    .min(1, "Start date is required.")
    .refine(isNotFutureDate, "Start date cannot be in the future."),
  endDate: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine(
      (value) => value === undefined || isNotFutureDate(value),
      "End date cannot be in the future.",
    ),
  currentlyWorkHere: z
    .union([z.literal("true"), z.literal("false"), z.boolean()])
    .transform((v) => v === true || v === "true"),
  university: z
    .string()
    .trim()
    .min(1, "University / College is required.")
    .max(150, "University cannot exceed 150 characters."),
  degree: z
    .string()
    .trim()
    .min(1, "Degree / Specialization is required.")
    .max(100, "Degree cannot exceed 100 characters."),
  graduationYear: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Enter a valid 4-digit graduation year."),
  street: z
    .string()
    .trim()
    .min(1, "Street is required.")
    .max(150, "Street cannot exceed 150 characters."),
  zipCode: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined)),
  countryCode: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined)),
  city: z
    .string()
    .trim()
    .min(1, "Please select a city.")
    .max(100, "City cannot exceed 100 characters."),
  state: z
    .string()
    .trim()
    .min(1, "Please select a state / province.")
    .max(100, "State cannot exceed 100 characters."),
  country: z
    .string()
    .trim()
    .min(1, "Please select a country."),
  phone: phoneSchema,
  personalEmail: emailSchema,
  linkedinUrl: linkedinUrlSchema,
  portfolioUrl: optionalUrlSchema,
  additionalText: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : undefined)),
});

export const joinUsApplicationSchema = joinUsApplicationBaseSchema.superRefine(
  (data, ctx) => {
    if (
      !data.currentlyWorkHere &&
      data.endDate &&
      data.startDate &&
      data.endDate < data.startDate
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "End date cannot be before start date.",
        path: ["endDate"],
      });
    }
  },
);

export type JoinUsApplication = z.infer<typeof joinUsApplicationSchema>;
