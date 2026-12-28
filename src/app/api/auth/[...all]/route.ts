import { getAuth } from "@/server/auth";
import { PlatformError } from "@/server/errors";
import { body, handle, privateHeaders, verifyOrigin } from "@/server/http";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
function dispatch(request: Request) {
  return handle("authentication", async () => {
    const path = new URL(request.url).pathname;
    const isGoogleCallback = request.method === "GET" && path === "/api/auth/callback/google";
    const isAuthAction = request.method === "POST" &&
      (path === "/api/auth/sign-in/social" || path === "/api/auth/sign-out");
    if (!isGoogleCallback && !isAuthAction) {
      throw new PlatformError("NOT_FOUND", "This action is not available.", 404);
    }
    if (request.method === "POST") {
      verifyOrigin(request);
      await body(request.clone());
    }
    const response = await getAuth().handler(request);
    for (const [key, value] of Object.entries(privateHeaders)) response.headers.set(key, value);
    return response;
  });
}
export const GET = dispatch;
export const POST = dispatch;
