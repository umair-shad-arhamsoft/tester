import { contactEnquirySchema } from "@shared/validation";
import {
  mailerErrorResponse,
  validationErrorResponse,
} from "@lib/api-utils";
import { sendContactEnquiry } from "@lib/contactMailer";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactEnquirySchema.safeParse(body);

  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  try {
    await sendContactEnquiry(parsed.data);
    return NextResponse.json({ message: "Your message has been sent." });
  } catch (err) {
    return mailerErrorResponse(err, "contact");
  }
}
