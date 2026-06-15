import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import type { ContactEnquiry, HireTalentEnquiry, JoinUsApplication } from "@shared/validation";

const mailerDir = path.dirname(fileURLToPath(import.meta.url));

/* ─── Contact mailer ──────────────────────────────────────────────
   Self-contained Nodemailer transport + send logic. All SMTP and
   address configuration is read from environment variables so nothing
   is hard-coded and credentials can be swapped without code changes.

   Kept deliberately small and free of Express coupling so it can be
   lifted into a Next.js API route (or any other runtime) later with
   minimal changes — it only depends on the shared ContactEnquiry type. */

const REQUIRED_ENV_VARS = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASS",
  "CONTACT_TO_EMAIL",
] as const;

export class ContactMailerConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContactMailerConfigError";
  }
}

function trimEnv(value: string): string {
  return value.trim().replace(/^["']|["']$/g, "");
}

function getMailerConfig() {
  const missing = REQUIRED_ENV_VARS.filter((name) => !process.env[name]?.trim());
  if (missing.length > 0) {
    throw new ContactMailerConfigError(
      `Missing required email environment variable(s): ${missing.join(", ")}.`,
    );
  }

  const port = Number.parseInt(trimEnv(process.env.SMTP_PORT as string), 10);
  if (Number.isNaN(port)) {
    throw new ContactMailerConfigError(
      `SMTP_PORT must be a number (received "${process.env.SMTP_PORT}").`,
    );
  }

  // SMTP_SECURE is optional; default to true for port 465, false otherwise.
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure =
    secureEnv === undefined || secureEnv === ""
      ? port === 465
      : secureEnv === "true" || secureEnv === "1";

  return {
    host: trimEnv(process.env.SMTP_HOST as string),
    port,
    secure,
    user: trimEnv(process.env.SMTP_USER as string),
    pass: trimEnv(process.env.SMTP_PASS as string),
    to: trimEnv(process.env.CONTACT_TO_EMAIL as string),
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveEmailTemplate(filename: string): string {
  const candidates = [
    path.join(mailerDir, "email-templates", filename),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new ContactMailerConfigError(
    `Email template not found: ${filename}. Looked in: ${candidates.join(", ")}`,
  );
}

function logMailEvent(message: string): void {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  console.log(`${formattedTime} [mailer] ${message}`);
}

function getSiteUrl(path = ""): string {
  const base =
    process.env.SITE_URL?.trim() || "https://offshore-employee.vercel.app";
  return `${base.replace(/\/$/, "")}${path}`;
}

function applyCommonTemplatePlaceholders(html: string): string {
  return html.replace(/\{\{SITE_URL\}\}/g, escapeHtml(getSiteUrl()));
}

function link(href: string, label: string): string {
  return `<a href="${escapeHtml(href)}" style="color:#bc0000;text-decoration:none;font-weight:500;border-bottom:1px dashed #bc0000;">${escapeHtml(label)}</a>`;
}

function paragraph(text: string): string {
  return `<p style="margin:0 0 16px;">${text}</p>`;
}

type UserThankYouContent = {
  preheader: string;
  eyebrow: string;
  heading: string;
  salutation: string;
  bodyHtml: string;
  subject: string;
  text: string;
};

function buildUserThankYouEmail(content: UserThankYouContent): {
  subject: string;
  text: string;
  html: string;
} {
  const templatePath = resolveEmailTemplate("user-thank-you.html");
  const html = applyCommonTemplatePlaceholders(
    fs
      .readFileSync(templatePath, "utf-8")
      .replace(/\{\{PREHEADER\}\}/g, escapeHtml(content.preheader))
      .replace(/\{\{EYEBROW\}\}/g, escapeHtml(content.eyebrow))
      .replace(/\{\{HEADING\}\}/g, escapeHtml(content.heading))
      .replace(/\{\{SALUTATION\}\}/g, escapeHtml(content.salutation))
      .replace(/\{\{BODY_CONTENT\}\}/g, content.bodyHtml),
  );

  return { subject: content.subject, text: content.text, html };
}

function buildContactThankYouContent(enquiry: ContactEnquiry): UserThankYouContent {
  const aboutUrl = getSiteUrl("/about");
  const contactUrl = getSiteUrl("/contact");

  const bodyHtml = [
    paragraph(
      "We've successfully received your message, and our team will review it shortly. If your enquiry requires a response, we'll get back to you as soon as possible.",
    ),
    paragraph(
      `In the meantime, take a moment to learn more ${link(aboutUrl, "about")} our company and core values. It will help you better understand who we are and how we work.`,
    ),
    paragraph(
      `If you have any further questions, please submit them through our ${link(contactUrl, "contact form")}.`,
    ),
  ].join("");

  const text = [
    `Dear ${enquiry.name},`,
    "",
    "We've successfully received your message, and our team will review it shortly. If your enquiry requires a response, we'll get back to you as soon as possible.",
    "",
    `Learn more about our company and core values: ${aboutUrl}`,
    `Contact us again: ${contactUrl}`,
    "",
    "Best Regards,",
    "Offshore Employee Team",
    "",
    "This message was sent automatically. Please do not reply to it.",
  ].join("\n");

  return {
    preheader: "Thank you for contacting Offshore Employee — we've received your message.",
    eyebrow: "Confirmation",
    heading: "Thank You for Contacting Us",
    salutation: `Dear ${enquiry.name},`,
    bodyHtml,
    subject: "Thank you for contacting us — Offshore Employee",
    text,
  };
}

function buildHireTalentThankYouContent(
  enquiry: HireTalentEnquiry,
): UserThankYouContent {
  const privacyUrl = getSiteUrl("/about");
  const aboutUrl = getSiteUrl("/about");
  const contactUrl = getSiteUrl("/contact");

  const bodyHtml = [
    paragraph(
      `We've successfully received your talent request for the <strong>${escapeHtml(enquiry.role)}</strong> role, and your information will be securely stored.`,
    ),
    paragraph(
      "<strong>What happens next?</strong> Our team will review your requirements. If we can match you with the right talent, we'll contact you shortly.",
    ),
    paragraph(
      `In the meantime, take a moment to learn more ${link(aboutUrl, "about")} our company and core values. It will help you better understand our mindset and how we support businesses.`,
    ),
    paragraph(
      `If you have any questions, please submit them through our ${link(contactUrl, "contact form")}.`,
    ),
  ].join("");

  const text = [
    `Dear ${enquiry.name},`,
    "",
    `We've successfully received your talent request for the ${enquiry.role} role, and your information will be securely stored in line with our privacy policy (${privacyUrl}).`,
    "",
    "What happens next? Our team will review your requirements. If we can match you with the right talent, we'll contact you shortly.",
    "",
    `Learn about our company: ${aboutUrl}`,
    `Contact us: ${contactUrl}`,
    "",
    "Best Regards,",
    "Offshore Employee Team",
    "",
    "This message was sent automatically. Please do not reply to it.",
  ].join("\n");

  return {
    preheader: `Thank you for your talent request for ${enquiry.role} — we've received it.`,
    eyebrow: "Confirmation",
    heading: "Thank You for Your Request",
    salutation: `Dear ${enquiry.name},`,
    bodyHtml,
    subject: "Thank you for your talent request — Offshore Employee",
    text,
  };
}

function buildJoinUsThankYouContent(
  application: JoinUsApplication,
): UserThankYouContent {
  const privacyUrl = getSiteUrl("/about");
  const aboutUrl = getSiteUrl("/about");
  const contactUrl = getSiteUrl("/contact");

  const bodyHtml = [
    paragraph(
      `We've successfully received your application for the <strong>${escapeHtml(application.jobTitle)}</strong> position, and your personal data will be securely stored.`,
    ),
    paragraph(
      "<strong>What happens next?</strong> Our team will review your CV. If your qualifications and skills match the requirements of the role, we'll contact you shortly.",
    ),
    paragraph(
      `In the meantime, take a moment to learn more ${link(aboutUrl, "about")} our company and core values. It will help you better understand our company and mindset.`,
    ),
    paragraph(
      `If you have any questions, please submit them through our ${link(contactUrl, "contact form")}.`,
    ),
  ].join("");

  const text = [
    "Dear User,",
    "",
    `We've successfully received your application for the ${application.jobTitle} position, and your personal data will be securely stored.`,
    "",
    "What happens next? Our team will review your CV. If your qualifications and skills match the requirements of the role, we'll contact you shortly.",
    "",
    `Learn about our company: ${aboutUrl}`,
    `Contact us: ${contactUrl}`,
    "",
    "Best Regards,",
    "Offshore Employee Team",
    "",
    "This message was sent automatically. Please do not reply to it.",
  ].join("\n");

  return {
    preheader: `Thank you for applying for ${application.jobTitle} — we've received your application.`,
    eyebrow: "Confirmation",
    heading: "Thank You for Your Application",
    salutation: "Dear User,",
    bodyHtml,
    subject: "Thank you for your application — Offshore Employee",
    text,
  };
}

async function sendUserThankYouEmail(
  transporter: nodemailer.Transporter,
  config: ReturnType<typeof getMailerConfig>,
  to: string,
  content: UserThankYouContent,
): Promise<void> {
  const { subject, text, html } = buildUserThankYouEmail(content);
  const adminFrom = config.user;

  const result = await transporter.sendMail({
    from: { name: "Offshore Employee", address: adminFrom },
    to,
    replyTo: adminFrom,
    envelope: {
      from: adminFrom,
      to,
    },
    subject,
    text,
    html,
    headers: {
      Organization: "Offshore Employee",
      "List-Unsubscribe": `<mailto:${adminFrom}?subject=Unsubscribe>`,
    },
    priority: "normal",
  });

  logMailEvent(
    `Thank-you email sent from ${adminFrom} to ${to} (messageId: ${result.messageId ?? "unknown"})`,
  );
}

function buildEmailContent(enquiry: ContactEnquiry) {
  const { name, email, phone, message } = enquiry;
  const phoneDisplay = phone && phone.length > 0 ? phone : "Not provided";
  const messageDisplay = message && message.length > 0 ? message : "Not provided";

  const subject = `New enquiry from ${name} — Offshore Employee`;

  const text = [
    "New contact enquiry — Offshore Employee",
    "----------------------------------------",
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Phone:   ${phoneDisplay}`,
    "",
    "Message:",
    messageDisplay,
  ].join("\n");

  const submittedAt = new Date().toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }) + " UTC";

  const templatePath = resolveEmailTemplate("contact-enquiry.html");
  const html = applyCommonTemplatePlaceholders(
    fs
      .readFileSync(templatePath, "utf-8")
      .replace(/\{\{SENDER_NAME\}\}/g, escapeHtml(name))
      .replace(/\{\{SENDER_EMAIL\}\}/g, escapeHtml(email))
      .replace(/\{\{SENDER_PHONE\}\}/g, escapeHtml(phoneDisplay))
      .replace(/\{\{MESSAGE\}\}/g, escapeHtml(messageDisplay).replace(/\n/g, "<br>"))
      .replace(/\{\{SUBMITTED_AT\}\}/g, escapeHtml(submittedAt))
      .replace(/\{\{REPLY_URL\}\}/g, `mailto:${escapeHtml(email)}`),
  );

  return { subject, text, html };
}

export async function sendContactEnquiry(enquiry: ContactEnquiry): Promise<void> {
  const config = getMailerConfig();

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  const { subject, text, html } = buildEmailContent(enquiry);

  // Send the user thank-you first (legitimate From address), then the admin
  // notification (which uses the submitter's address as the visible From).
  await sendUserThankYouEmail(
    transporter,
    config,
    enquiry.email,
    buildContactThankYouContent(enquiry),
  );

  const adminResult = await transporter.sendMail({
    // The visible "From" is the person who filled out the form, so the
    // enquiry shows their name and address and replies go straight to them.
    from: { name: enquiry.name, address: enquiry.email },
    to: config.to,
    replyTo: enquiry.email,
    // The SMTP envelope sender stays the authenticated account so providers
    // don't reject the message on SPF/sender checks.
    envelope: {
      from: config.user,
      to: config.to,
    },
    subject,
    text,
    html,
  });

  logMailEvent(
    `Admin notification sent to ${config.to} (messageId: ${adminResult.messageId ?? "unknown"})`,
  );
}

/* ─── Hire-talent mailer ──────────────────────────────────────────
   Shares the same transport/config setup as the contact mailer above
   (getMailerConfig + the same SMTP env vars and CONTACT_TO_EMAIL inbox).
   Builds a branded email — same visual style as the contact email — that
   lists every submitted field, with the submitter's address as the
   visible From / reply-to. */


function buildHireTalentEmailContent(enquiry: HireTalentEnquiry) {
  const orNotProvided = (value?: string) =>
    value && value.length > 0 ? value : "Not provided";

  const name = enquiry.name;
  const email = enquiry.email;
  const phone = enquiry.phone;
  const company = orNotProvided(enquiry.company);
  const role = enquiry.role;
  const skills = orNotProvided(enquiry.skills);
  const yearsOfExperience = orNotProvided(enquiry.yearsOfExperience);
  const availability = enquiry.availability;
  const hours = orNotProvided(enquiry.hours);
  const startDate = orNotProvided(enquiry.startDate);
  const notes = orNotProvided(enquiry.notes);

  const subject = `New talent request from ${name} — Offshore Employee`;

  const text = [
    "New talent request — Offshore Employee",
    "----------------------------------------",
    `Name:                ${name}`,
    `Email:               ${email}`,
    `Phone:               ${phone}`,
    `Company:             ${company}`,
    `Job role:            ${role}`,
    `Tech skills:         ${skills}`,
    `Years of experience: ${yearsOfExperience}`,
    `Availability:        ${availability}`,
    `Hours per week:      ${hours}`,
    `Preferred start:     ${startDate}`,
    "",
    "Additional notes:",
    notes,
  ].join("\n");

  const hireTalentTemplatePath = resolveEmailTemplate("hire-talent-enquiry.html");
  const html = applyCommonTemplatePlaceholders(
    fs
      .readFileSync(hireTalentTemplatePath, "utf-8")
      .replace(/\{\{NAME\}\}/g, escapeHtml(name))
      .replace(/\{\{EMAIL\}\}/g, escapeHtml(email))
      .replace(/\{\{REPLY_URL\}\}/g, `mailto:${escapeHtml(email)}`)
      .replace(/\{\{PHONE\}\}/g, escapeHtml(phone))
      .replace(/\{\{COMPANY\}\}/g, escapeHtml(company))
      .replace(/\{\{JOB_ROLE\}\}/g, escapeHtml(role))
      .replace(/\{\{TECH_SKILLS\}\}/g, escapeHtml(skills))
      .replace(/\{\{YEARS_OF_EXPERIENCE\}\}/g, escapeHtml(yearsOfExperience))
      .replace(/\{\{AVAILABILITY\}\}/g, escapeHtml(availability))
      .replace(/\{\{HOURS_PER_WEEK\}\}/g, escapeHtml(hours))
      .replace(/\{\{PREFERRED_START_DATE\}\}/g, escapeHtml(startDate))
      .replace(/\{\{ADDITIONAL_NOTES\}\}/g, escapeHtml(notes).replace(/\n/g, "<br>")),
  );

  return { subject, text, html };
}

export async function sendHireTalentEnquiry(
  enquiry: HireTalentEnquiry,
): Promise<void> {
  const config = getMailerConfig();

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  const { subject, text, html } = buildHireTalentEmailContent(enquiry);

  await sendUserThankYouEmail(
    transporter,
    config,
    enquiry.email,
    buildHireTalentThankYouContent(enquiry),
  );

  const adminResult = await transporter.sendMail({
    // The visible "From" is the person who filled out the form, so replies
    // go straight to them.
    from: { name: enquiry.name, address: enquiry.email },
    to: config.to,
    replyTo: enquiry.email,
    // The SMTP envelope sender stays the authenticated account so providers
    // don't reject the message on SPF/sender checks.
    envelope: {
      from: config.user,
      to: config.to,
    },
    subject,
    text,
    html,
  });

  logMailEvent(
    `Admin notification sent to ${config.to} (messageId: ${adminResult.messageId ?? "unknown"})`,
  );
}

/* ─── Join-us application mailer ─────────────────────────────────
   Sends a branded email for each job application submitted through the
   Join Us page. Files (profile picture and resume) are forwarded as
   email attachments so the reviewer has everything in one place. */

interface FileAttachment {
  originalname: string;
  buffer: Buffer;
  mimetype: string;
}

function buildJoinUsEmailContent(application: JoinUsApplication) {
  const or = (v?: string) => (v && v.length > 0 ? v : "Not provided");

  const {
    jobTitle, currentRole, company, startDate, endDate, currentlyWorkHere,
    university, degree, graduationYear,
    street, zipCode, city, state, country,
    phone, personalEmail, linkedinUrl, portfolioUrl, additionalText,
  } = application;

  const workPeriod = currentlyWorkHere
    ? `${startDate} — Present`
    : `${startDate} — ${or(endDate)}`;

  const subject = `New job application: ${jobTitle} (${currentRole}) — Offshore Employee`;

  const text = [
    "New job application — Offshore Employee",
    "----------------------------------------",
    "WORK EXPERIENCE",
    `Title:              ${jobTitle}`,
    `Current Role:       ${currentRole}`,
    `Company:            ${company}`,
    `Period:             ${workPeriod}`,
    "",
    "EDUCATION",
    `University:         ${university}`,
    `Degree:             ${degree}`,
    `Graduation Year:    ${graduationYear}`,
    "",
    "ADDRESS",
    `Street:             ${street}`,
    `Zip / Postal:       ${or(zipCode)}`,
    `City:               ${city}`,
    `State / Province:   ${state}`,
    `Country:            ${country}`,
    "",
    "PERSONAL DETAILS",
    `Phone:              ${phone}`,
    `Email:              ${personalEmail}`,
    `LinkedIn:           ${linkedinUrl}`,
    `Portfolio:          ${or(portfolioUrl)}`,
    "",
    "Additional Notes:",
    or(additionalText),
  ].join("\n");

  const additionalNotesSection = additionalText
    ? `<div style="margin-top:24px;padding-top:24px;border-top:1px solid #f0f1f3;">
        <p style="margin:0 0 10px;font-family:'Inter',Arial,sans-serif;font-size:11px;font-weight:600;color:#9ca3af;letter-spacing:1px;text-transform:uppercase;">Additional Notes</p>
        <div style="background:#f9fafb;border:1px solid #e5e7eb;border-left:3px solid #bc0000;border-radius:12px;padding:14px 14px 14px 18px;">
          <p style="margin:0;font-family:'Inter',Arial,sans-serif;font-size:14px;font-weight:400;color:#364153;line-height:1.8;white-space:pre-wrap;">${escapeHtml(additionalText).replace(/\n/g, "<br>")}</p>
        </div>
      </div>`
    : "";

  const joinUsTemplatePath = resolveEmailTemplate("join-us-application.html");
  const html = applyCommonTemplatePlaceholders(
    fs
      .readFileSync(joinUsTemplatePath, "utf-8")
      .replace(/\{\{JOB_TITLE\}\}/g, escapeHtml(jobTitle))
      .replace(/\{\{CURRENT_ROLE\}\}/g, escapeHtml(currentRole))
      .replace(/\{\{COMPANY\}\}/g, escapeHtml(company))
      .replace(/\{\{WORK_PERIOD\}\}/g, escapeHtml(workPeriod))
      .replace(/\{\{UNIVERSITY\}\}/g, escapeHtml(university))
      .replace(/\{\{DEGREE\}\}/g, escapeHtml(degree))
      .replace(/\{\{GRADUATION_YEAR\}\}/g, escapeHtml(graduationYear))
      .replace(/\{\{STREET\}\}/g, escapeHtml(street))
      .replace(/\{\{ZIP_CODE\}\}/g, escapeHtml(or(zipCode)))
      .replace(/\{\{CITY\}\}/g, escapeHtml(city))
      .replace(/\{\{STATE\}\}/g, escapeHtml(state))
      .replace(/\{\{COUNTRY\}\}/g, escapeHtml(country))
      .replace(/\{\{PHONE\}\}/g, escapeHtml(phone))
      .replace(/\{\{EMAIL\}\}/g, escapeHtml(personalEmail))
      .replace(/\{\{EMAIL_URL\}\}/g, `mailto:${escapeHtml(personalEmail)}`)
      .replace(/\{\{LINKEDIN_URL\}\}/g, escapeHtml(linkedinUrl))
      .replace(/\{\{PORTFOLIO\}\}/g, escapeHtml(or(portfolioUrl)))
      .replace(/\{\{ADDITIONAL_NOTES_SECTION\}\}/g, additionalNotesSection),
  );

  return { subject, text, html };
}

export async function sendJoinUsApplication(
  application: JoinUsApplication,
  attachments: FileAttachment[],
): Promise<void> {
  const config = getMailerConfig();

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  const { subject, text, html } = buildJoinUsEmailContent(application);

  await sendUserThankYouEmail(
    transporter,
    config,
    application.personalEmail,
    buildJoinUsThankYouContent(application),
  );

  const adminResult = await transporter.sendMail({
    from: { name: application.jobTitle, address: config.user },
    to: config.to,
    replyTo: application.personalEmail,
    envelope: {
      from: config.user,
      to: config.to,
    },
    subject,
    text,
    html,
    attachments: attachments.map((f) => ({
      filename: f.originalname,
      content: f.buffer,
      contentType: f.mimetype,
    })),
  });

  logMailEvent(
    `Admin notification sent to ${config.to} (messageId: ${adminResult.messageId ?? "unknown"})`,
  );
}
