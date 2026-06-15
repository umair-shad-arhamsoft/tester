const PROFILE_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const RESUME_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const RESUME_EXTENSIONS = new Set(["pdf", "doc", "docx"]);

export function validateJoinUsUploads(
  profilePicture: File | null,
  resume: File | null,
): Record<string, string> {
  const fieldErrors: Record<string, string> = {};

  if (!profilePicture) {
    fieldErrors.profilePicture = "Profile picture is required.";
  } else if (!PROFILE_IMAGE_TYPES.has(profilePicture.type)) {
    fieldErrors.profilePicture =
      "Profile picture must be a JPG, PNG, WEBP, or GIF image.";
  }

  if (!resume) {
    fieldErrors.resume = "Resume is required.";
  } else {
    const extension = resume.name.split(".").pop()?.toLowerCase() ?? "";
    const hasValidType =
      RESUME_MIME_TYPES.has(resume.type) || RESUME_EXTENSIONS.has(extension);
    if (!hasValidType) {
      fieldErrors.resume = "Resume must be a PDF, DOC, or DOCX file.";
    }
  }

  return fieldErrors;
}

export async function fileToAttachment(file: File) {
  const buffer = Buffer.from(await file.arrayBuffer());
  return {
    originalname: file.name,
    buffer,
    mimetype: file.type,
  };
}
