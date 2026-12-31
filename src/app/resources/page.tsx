import type { Metadata } from "next";
import Link from "next/link";
import { ResourceDirectory } from "@/components/ResourceDirectory";
import { ChapterGreeting } from "@/components/ChapterGreeting";
import { SitePage } from "@/components/SitePage";
import { resourceCategories } from "@/lib/sep-2026-refresh";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Explore Georgia Tech pre-health scholarships, internships, research, leadership, community service, volunteering, and advising resources.",
};

export default function ResourcesPage() {
  return (
    <SitePage warm>
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <header className="border-b border-gt-gold/50 pb-5">
          <ChapterGreeting>Paso a paso</ChapterGreeting>
          <h1 className="text-4xl font-black text-gt-navy sm:text-5xl">Resources</h1>
          <p className="mt-3 leading-7 text-slate-700">
            Wondering who to ask about classes or how to find a research lab? We’ve gathered advising contacts, volunteer programs and ways to pay for school here.
          </p>
          <Link href="/opportunities" className="text-link mt-2 inline-block font-semibold">
            View active applications <span aria-hidden="true">→</span>
          </Link>
        </header>
        <div className="mt-5">
          <ResourceDirectory categories={resourceCategories} />
        </div>
      </div>
    </SitePage>
  );
}
