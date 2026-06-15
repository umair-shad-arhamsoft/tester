const FIELD_SELECTORS = [
  (field: string) => `[data-form-field="${field}"]`,
  (field: string) => `[data-form-error="${field}"]`,
  (field: string) => `[name="${field}"]`,
  (field: string) => `#${field}-input`,
  (field: string) => `#contact-${field}`,
  (field: string) => `#hire-${field}`,
  (field: string) => `[data-testid="input-hire-${field}"]`,
  (field: string) => `[data-testid="error-contact-${field}"]`,
  (field: string) => `[data-testid="error-hire-${field}"]`,
];

export function scrollToFirstFormError(
  errors: Record<string, string>,
  fieldOrder?: string[],
  delayMs = 100,
): void {
  const keys = fieldOrder?.filter((key) => errors[key]) ?? Object.keys(errors);
  if (keys.length === 0) return;

  window.setTimeout(() => {
    for (const field of keys) {
      for (const selector of FIELD_SELECTORS) {
        const element = document.querySelector(selector(field));
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
          if (element instanceof HTMLElement && "focus" in element) {
            element.focus({ preventScroll: true });
          }
          return;
        }
      }
    }
  }, delayMs);
}
