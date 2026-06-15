import { NextResponse } from "next/server";
import type { ZodError } from "zod";
import { ContactMailerConfigError } from "./contactMailer";

export function validationErrorResponse(error: ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }
  return NextResponse.json(
    {
      message: "Please correct the highlighted fields and try again.",
      errors: fieldErrors,
    },
    { status: 400 },
  );
}

export function fieldErrorsResponse(errors: Record<string, string>) {
  return NextResponse.json(
    {
      message: "Please correct the highlighted fields and try again.",
      errors,
    },
    { status: 400 },
  );
}

export function mailerErrorResponse(
  err: unknown,
  formType: "contact" | "hire-talent" | "join-us",
) {
  const configMessages: Record<typeof formType, string> = {
    contact:
      "The contact form is not configured to send email yet. Please try again later.",
    "hire-talent":
      "The hire-talent form is not configured to send email yet. Please try again later.",
    "join-us":
      "The application form is not configured to send email yet. Please try again later.",
  };

  const sendFailureMessages: Record<typeof formType, string> = {
    contact:
      "We couldn't send your message right now. Please try again in a moment.",
    "hire-talent":
      "We couldn't send your request right now. Please try again in a moment.",
    "join-us":
      "We couldn't send your application right now. Please try again in a moment.",
  };

  if (err instanceof ContactMailerConfigError) {
    console.error(`${formType} form email is not configured:`, err.message);
    return NextResponse.json(
      { message: configMessages[formType] },
      { status: 500 },
    );
  }

  console.error(`Failed to send ${formType} submission:`, err);
  return NextResponse.json(
    { message: sendFailureMessages[formType] },
    { status: 502 },
  );
}
