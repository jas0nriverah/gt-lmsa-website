"use client";

import { useState } from "react";

export function BoardContact({ email }: { email: string }) {
  const [notice, setNotice] = useState("");
  const compose = new URLSearchParams({ view: "cm", fs: "1", to: email });

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setNotice("Email address copied.");
    } catch {
      setNotice("Select the address above to copy it manually.");
    }
  }

  return (
    <div className="mt-4">
      <p className="text-slate-700">
        Email our board at{" "}
        <a href={`mailto:${email}`} className="text-link select-all break-words font-semibold">{email}</a>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a className="button button-primary" href={`https://mail.google.com/mail/?${compose}`}
          target="_blank" rel="noopener noreferrer">
          Open Gmail <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <button type="button" className="button button-secondary cursor-pointer" onClick={copyEmail}>
          Copy email
        </button>
      </div>
      <p role="status" className="mt-2 text-sm font-semibold text-gt-navy empty:hidden">{notice}</p>
    </div>
  );
}
