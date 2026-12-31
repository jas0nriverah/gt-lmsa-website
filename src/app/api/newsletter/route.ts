import { body, handle, json, rateLimit, verifyOrigin } from "@/server/http";
import { recordSignup, signupAddress } from "@/server/newsletter";

export function POST(request: Request) {
  return handle("newsletter_signup", async () => {
    verifyOrigin(request);
    const address = signupAddress(await body(request));
    const network = process.env.VERCEL === "1"
      ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0] : null;
    await rateLimit(`newsletter:${network ?? "anonymous"}`, 20);
    await recordSignup(address);
    return json({ received: true });
  });
}
