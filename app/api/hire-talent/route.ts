import { hireTalentEnquirySchema } from "@shared/validation";
import {
  mailerErrorResponse,
  validationErrorResponse,
} from "@lib/api-utils";
import { sendHireTalentEnquiry } from "@lib/contactMailer";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = hireTalentEnquirySchema.safeParse(body);

  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  try {
    await sendHireTalentEnquiry(parsed.data);
    return NextResponse.json({ message: "Your request has been sent." });
  } catch (err) {
    return mailerErrorResponse(err, "hire-talent");
  }
}
