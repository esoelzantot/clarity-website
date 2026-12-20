/** Digits only, with Arabic-Indic (٠-٩) and Persian (۰-۹) digits turned into 0-9 first. */
const latinDigits = (s: string) =>
  s
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/\D/g, "");

export const MIN_PHONE_DIGITS = 8;
export const MAX_PHONE_DIGITS = 15; // E.164

/**
 * Turns whatever a visitor typed into digits in international format (no "+"), ready for wa.me and tel:,
 * or returns null when it cannot be a phone number.
 *
 *   "+201095767137", "00201095767137", "201095767137"  -> "201095767137"
 *   "01095767137" (local, leading 0)                     -> "201095767137"   (0 dropped, country code added)
 *   "1095767137" (local, no 0)                           -> "201095767137"
 *   "+20 (0) 109 576 7137"                               -> "201095767137"   (the trunk 0 after the code is dropped)
 *
 * Valid length is 8 to 15 digits. `defaultCountryCode` is used for local numbers (default: Egypt, "20").
 */
export function normalizePhone(raw: string, defaultCountryCode = "20"): string | null {
  const cc = latinDigits(defaultCountryCode).replace(/^0+/, "") || "20";
  const text = raw.trim();
  const plus = /^[+＋]/.test(text) || /^[+＋]/.test(text.replace(/^[^\d٠-٩۰-۹+＋]+/, ""));
  let digits = latinDigits(text);
  if (!digits) return null;

  if (plus) {
    // already international
  } else if (digits.startsWith("00")) {
    digits = digits.slice(2);
  } else if (digits.startsWith("0")) {
    digits = cc + digits.slice(1);
  } else if (!(digits.startsWith(cc) && digits.length >= cc.length + 7)) {
    digits = cc + digits;
  }

  // "+20 (0) 1095767137": nobody dials the 0 after the country code.
  if (digits.startsWith(cc + "0")) digits = cc + digits.slice(cc.length + 1);
  if (digits.startsWith("0")) return null;

  return digits.length >= MIN_PHONE_DIGITS && digits.length <= MAX_PHONE_DIGITS ? digits : null;
}
