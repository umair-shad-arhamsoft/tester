export const CONSIDERATIONS = [
  "Provide accurate personal information for quick contact.",
  "Register yourself with your name, phone number & email address",
];

export const STEPS = [
  { label: "Personal Info" },
  { label: "Contact Details" },
  { label: "Skills & Experience" },
  { label: "Work Hours" },
  { label: "Additional Info" },
];

export const STEP_SUBHEADINGS = [
  "Tell us about yourself",
  "How can we reach you?",
  "What skills are you looking for?",
  "What hours work best?",
  "Any final details?",
];

export interface FieldDef {
  id: string;
  label: string;
  required?: boolean;
  placeholder: string;
  type?: string;
  inputMode?: "numeric";
  maxLength?: number;
  showCount?: boolean;
  min?: string;
  max?: string;
  textarea?: boolean;
}

export const STEP_FIELDS: FieldDef[][] = [
  [
    { id: "name", label: "Your Name", required: true, placeholder: "Your Name", type: "text", maxLength: 100 },
    { id: "email", label: "Your Email", required: true, placeholder: "name@company.com", type: "email" },
  ],
  [
    { id: "phone", label: "Phone Number", required: true, placeholder: "+1 (555) 000-0000", type: "tel" },
    { id: "company", label: "Company Name", required: true, placeholder: "Company Inc.", type: "text", maxLength: 150 },
  ],
  [
    { id: "role", label: "Job Role", required: true, placeholder: "e.g. Senior Developer", type: "text", maxLength: 100 },
    { id: "skills", label: "Tech Skills", required: true, placeholder: "e.g. React, Node.js, AWS", type: "text" },
  ],
  [
    { id: "availability", label: "Availability", required: true, placeholder: "e.g. Full-time, Part-time", type: "text", maxLength: 50 },
    { id: "hours", label: "Hours Per Week", required: true, placeholder: "e.g. 40", type: "text", inputMode: "numeric", maxLength: 3 },
  ],
  [
    { id: "startDate", label: "Preferred Start Date", required: true, placeholder: "", type: "date" },
    { id: "notes", label: "Additional Notes", required: false, placeholder: "Any extra details you'd like us to know…", type: "text", maxLength: 1000, showCount: true, textarea: true },
  ],
];
