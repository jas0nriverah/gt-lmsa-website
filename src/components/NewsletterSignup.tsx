"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";

type Status = "idle" | "pending" | "success" | "invalid" | "busy" | "error";

export function NewsletterSignup({ contact }: { contact: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const address = useRef<HTMLInputElement>(null);
  const pending = status === "pending";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !address.current) return;
    const email = address.current.value.trim();
    setStatus("pending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        signal: AbortSignal.timeout(18000),
      });
      if (response.status === 400) setStatus("invalid");
      else if (response.status === 429) setStatus("busy");
      else if (response.ok && (await response.json()).data?.received === true) setStatus("success");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-3xl border border-[#e9cfac] bg-white shadow-[0_8px_26px_#8b451314]">
      <div aria-hidden="true" className="flex h-2">
        {["#a43d2b", "#efa82c", "#17786d", "#79446a"].map(color => (
          <span className="flex-1" key={color} style={{ background: color }} />
        ))}
      </div>
      <div className="p-5 sm:p-8" aria-live="polite">
        {status === "success" ? (
          <div role="status">
            <h3 lang="es" className="text-2xl font-bold text-[#17786d]">¡Gracias!</h3>
            <p className="mt-3 leading-7">We received your signup for Monday emails. See you soon!</p>
          </div>
        ) : (
          <form onSubmit={submit} aria-labelledby="newsletter-title">
            <h3 id="newsletter-title" className="text-2xl font-bold text-gt-navy">Monday emails</h3>
            <p className="mt-2 leading-6 text-slate-700">Get this week’s events, pre-health opportunities and updates from LMSA National in one email.</p>
            <label className="mb-2 mt-5 block font-semibold text-gt-navy" htmlFor="newsletter-address">Your email address</label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input ref={address} id="newsletter-address" type="email" required autoComplete="email" maxLength={254}
                readOnly={pending} aria-invalid={status === "invalid"} aria-describedby="newsletter-note newsletter-feedback"
                placeholder="you@gatech.edu" onChange={() => setStatus("idle")}
                className="min-w-0 flex-1 rounded-xl border border-slate-400 bg-white px-4 py-3 text-base text-gt-navy" />
              <button type="submit" disabled={pending}
                className="cursor-pointer rounded-xl bg-[#a43d2b] px-5 py-3 font-bold text-white hover:bg-gt-navy disabled:opacity-70">
                {pending ? "Signing up…" : "Sign me up"}
              </button>
            </div>
            <div id="newsletter-feedback" className="text-sm font-medium text-[#953321] empty:hidden mt-3">
              {status === "invalid" && "Please check your email address and try again."}
              {status === "busy" && "Please wait a minute before trying again."}
              {status === "error" && <>We couldn’t confirm your signup. Try again or{" "}
                <a className="text-link" href={`mailto:${contact}`}>email us</a>.</>}
            </div>
            <p id="newsletter-note" className="mt-3 text-sm leading-6 text-slate-600">
              Reply “unsubscribe” anytime. <Link href="/privacy" className="text-link">Privacy</Link>
            </p>
            <noscript>Enable JavaScript to sign up or email {contact}.</noscript>
          </form>
        )}
      </div>
    </div>
  );
}
