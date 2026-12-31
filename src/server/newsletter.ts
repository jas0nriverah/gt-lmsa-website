import { PlatformError } from "./errors";
import { normalizeEmail, object, text } from "./validation";

// The chapter's single-question form. Recreating its email question changes this field ID.
const endpoint = "https://docs.google.com/forms/d/e/1FAIpQLSfPH-OT28zYuuejQTu4w52sWFoFzryC6r1sXvkKEQTWExNugA/formResponse";
const field = "entry.1801085889";

export function signupAddress(input: unknown) {
  const { email } = object(input, ["email"]);
  const address = normalizeEmail(text(email, "Email address", 254));
  const [local, domain, extra] = address.split("@");
  const labels = domain?.split(".") ?? [];
  if (extra !== undefined || local.length > 64 || !/^[a-z0-9_][a-z0-9._+'%-]*$/.test(local)
    || local.endsWith(".") || local.includes("..") || labels.length < 2
    || labels.some(label => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) {
    throw new PlatformError("INVALID_EMAIL", "Please enter a valid email address.");
  }
  return address;
}

export async function recordSignup(address: string, send = fetch) {
  const response = await send(endpoint, {
    method: "POST",
    body: new URLSearchParams({ [field]: address }),
    headers: { "Accept-Language": "en-US" },
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
  // Google can also return HTML for a closed form or validation error.
  if (!response.ok || !(await response.text()).includes("Your response has been recorded")) {
    throw new PlatformError("SIGNUP_UNCONFIRMED", "We couldn’t confirm your signup.", 503);
  }
}
