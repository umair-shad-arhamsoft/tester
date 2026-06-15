import { joinUsApplicationSchema } from "@shared/validation";
import {
  fieldErrorsResponse,
  mailerErrorResponse,
  validationErrorResponse,
} from "@lib/api-utils";
import { sendJoinUsApplication } from "@lib/contactMailer";
import {
  fileToAttachment,
  validateJoinUsUploads,
} from "@lib/join-us-uploads";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();

  const body: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") {
      body[key] = value;
    }
  }

  const parsed = joinUsApplicationSchema.safeParse(body);

  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  const profilePicture = formData.get("profilePicture");
  const resume = formData.get("resume");

  const fileErrors = validateJoinUsUploads(
    profilePicture instanceof File ? profilePicture : null,
    resume instanceof File ? resume : null,
  );

  if (Object.keys(fileErrors).length > 0) {
    return fieldErrorsResponse(fileErrors);
  }

  const attachments = await Promise.all(
    [profilePicture, resume]
      .filter((f): f is File => f instanceof File)
      .map(fileToAttachment),
  );

  try {
    await sendJoinUsApplication(parsed.data, attachments);
    return NextResponse.json({ message: "Your application has been sent." });
  } catch (err) {
    return mailerErrorResponse(err, "join-us");
  }
}
