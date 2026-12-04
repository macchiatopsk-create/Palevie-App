/** Local form safeguard shown BEFORE any Auth request. It complements, and does
 * not replace, the breach-prefix check in passwordSafety.ts / authPasswordGuard.ts.
 * Never log, store, hash for telemetry, or send the password anywhere here.
 * Existing passwords must still be accepted at sign-in; validate only NEW ones.
 */
export const NEW_PASSWORD_HELP = "Use at least 12 characters. A unique passphrase or password-manager password is best.";
export function newPasswordError(password: string): string | null {
  if (Array.from(password).length < 12) return "Use at least 12 characters for your new password.";
  const simplified = password.toLowerCase().replace(/[\s!@#$%^&*()_+\-=.,?]/g, "");
  // Repeats are checked on BOTH strings: stripping symbols can erase a padded
  // pattern entirely ("!!!!!!!!!!!!" -> ""), so the unstripped text is checked too.
  const lowered = password.toLowerCase();
  if (/^(password|qwerty|letmein|welcome|admin|palevie|iloveyou|abc123|1234567890)\d*$/.test(simplified)
      || /^([\s\S]{1,4})\1{2,}$/u.test(simplified)
      || /^([\s\S]{1,4})\1{2,}$/u.test(lowered)
      || /^\d+$/.test(simplified)) {
    return "That password is too easy to guess. Choose a unique passphrase instead.";
  }
  return null;
}
/** Auth errors can arrive as empty or serialized objects. Show a readable
 * message, never "{}" or "[object Object]", and never anything but the text. */
export function authErrorMessage(error: unknown, fallback: string): string {
  try {
    const message = error && typeof error === "object" ? (error as { message?: unknown }).message : error;
    if (typeof message === "string") {
      const text = message.trim();
      if (text && text.length <= 240 && !/^[{\[]/.test(text) && text !== "[object Object]") return text;
    }
  } catch { /* A throwing getter must not break the form. */ }
  return fallback;
}
