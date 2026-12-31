import { SitePage } from "@/components/SitePage";
import { contactLinks } from "@/lib/site-data";
import { ENGAGE_URL } from "@/lib/engage";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <SitePage warm>
      <article className="mx-auto max-w-3xl space-y-5 px-5 py-12 leading-7 text-slate-700 sm:px-8">
        <h1 className="text-4xl font-bold text-gt-navy">Privacy</h1>
        <p>
          You can browse this site without an account. Chapter membership is managed through{" "}
          <a href={ENGAGE_URL} className="text-link">Georgia Tech Engage</a>.
          Engage and any external registration forms handle the information you submit to them.
        </p>
        <h2 className="pt-3 text-xl font-bold text-gt-navy">Weekly emails</h2>
        <p>
          We save your email in our chapter’s private Google Forms responses and add it to our Monday mailing list.
          Only enter your own address. Other subscribers can’t see your response.
          To leave the list, reply “unsubscribe” to a chapter email or contact{" "}
          <a className="text-link break-all" href={`mailto:${contactLinks.email}`}>{contactLinks.email}</a>.
        </p>
        <h2 className="pt-3 text-xl font-bold text-gt-navy">Past registrations and accounts</h2>
        <p>
          If you previously used our member portal, we may still have your name, verified email,
          account ID, membership status, profile details, event registrations, cancellations and attendance.
          Authorized officers can review records and export attendance for chapter administration.
          We don’t publish attendee lists or sell your information.
        </p>
        <p>
          Records remain on file until a verified deletion request is processed.
          To request access, corrections or deletion, email{" "}
          <a className="text-link" href={`mailto:${contactLinks.email}`}>{contactLinks.email}</a>{" "}
          from your registered address. Please leave out medical or patient information.
        </p>
        <h2 className="pt-3 text-xl font-bold text-gt-navy">Officer access</h2>
        <p>
          Vercel hosts the site and Neon stores chapter records. Officers use Google sign-in and
          essential session cookies. We keep a private history of administrative actions, including
          changes to events, attendance and exports, with timestamps and record identifiers.
        </p>
      </article>
    </SitePage>
  );
}
