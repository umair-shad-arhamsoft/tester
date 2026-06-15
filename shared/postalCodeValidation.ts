import {
  getCountryByCode,
  validatePostalCode,
} from "postal-code-checker";

const INVALID_POSTAL_MESSAGE =
  "Enter a valid postal code for the selected country.";

export function countryHasPostalFormat(countryIso2: string): boolean {
  const country = getCountryByCode(countryIso2);
  if (!country) return false;
  return country.postalCodePatterns.length > 0;
}

export function getPostalCodeExample(countryIso2: string): string | undefined {
  const country = getCountryByCode(countryIso2);
  return country?.examplePostalCodes[0];
}

export function getPostalCodePlaceholder(countryIso2: string): string {
  if (!countryIso2) return "Optional";
  if (!countryHasPostalFormat(countryIso2)) return "Optional";
  return getPostalCodeExample(countryIso2) ?? "Optional";
}

export function validatePostalCodeForCountry(
  countryIso2: string | undefined,
  zipCode: string,
): { valid: boolean; message: string } {
  const trimmed = zipCode.trim();
  if (!trimmed) {
    return { valid: true, message: "" };
  }

  if (!countryIso2) {
    return {
      valid: false,
      message: "Please select a country before entering a postal code.",
    };
  }

  if (!countryHasPostalFormat(countryIso2)) {
    return { valid: true, message: "" };
  }

  if (!validatePostalCode(countryIso2, trimmed)) {
    return { valid: false, message: INVALID_POSTAL_MESSAGE };
  }

  return { valid: true, message: "" };
}
