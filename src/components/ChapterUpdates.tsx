import { NewsletterSignup } from "./NewsletterSignup";
import Link from "next/link";
import { contactLinks } from "@/lib/site-data";
import { ChapterGreeting } from "./ChapterGreeting";

export function ChapterUpdates() {
  return (
    <section id="updates" aria-labelledby="updates-heading" className="chapter-wash scroll-mt-24 border-y border-gt-gold/40">
      <div className="mx-auto grid max-w-[76rem] items-center gap-6 px-5 py-10 sm:px-8 lg:grid-cols-[4fr_5fr] lg:gap-14">
        <div className="max-w-xl">
          <ChapterGreeting>¡Sigamos en contacto!</ChapterGreeting>
          <h2 id="updates-heading" className="text-3xl font-bold text-gt-navy sm:text-4xl">
            Stay in touch
          </h2>
          <p className="mt-4 leading-7 text-slate-700">
            <strong>WhatsApp and email</strong> are the main ways we keep in touch.
            Join our group chat for quick reminders and to see who’s going to the next event.
          </p>
          <p className="mt-3 leading-7 text-slate-700">
            You can also check <Link className="text-link font-semibold" href="/events">events</Link> and{" "}
            <Link className="text-link font-semibold" href="/opportunities">open opportunities</Link> here on the website.
          </p>
          <a className="button button-primary mt-5" href={contactLinks.whatsappGroup}>
            Join our WhatsApp group <span aria-hidden="true">↗</span>
          </a>
        </div>
        <NewsletterSignup contact={contactLinks.email} />
      </div>
    </section>
  );
}
