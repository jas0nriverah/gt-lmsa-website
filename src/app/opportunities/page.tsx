import type { Metadata } from "next";
import { OpportunityDirectory, type DirectorySection } from "@/components/OpportunityDirectory";
import { ChapterGreeting } from "@/components/ChapterGreeting";
import { SitePage } from "@/components/SitePage";
import {
  nearTermOpportunityCategories,
  OPPORTUNITY_LINKS_REVIEWED,
} from "@/lib/near-term-opportunities";
import {
  getOpenNowOpportunities,
  getNominationOpportunities,
  getUnavailableOpportunities,
  OPEN_OPPORTUNITIES_REVIEWED,
} from "@/lib/open-opportunities";
import type { OpportunityStatus } from "@/lib/site-types";
import { scholarships } from "@/lib/stale-status-sep-14";

export const metadata: Metadata = {
  title: "Opportunities",
  description:
    "Scholarships, Summer 2027 internships and research, leadership, community service, and hospital volunteering for Georgia Tech pre-health students.",
};

export const dynamic = "force-dynamic";

const STATUS_SORT_ORDER: Record<OpportunityStatus, number> = {
  open: 0,
  upcoming: 1,
  recurring: 2,
  "verify-current-cycle": 3,
  closed: 4,
};

export default function OpportunitiesPage() {
  const funding = [...scholarships]
    .sort((a, b) => STATUS_SORT_ORDER[a.status] - STATUS_SORT_ORDER[b.status])
    .map((item) => ({ kind: "scholarship" as const, item }));

  const sections: DirectorySection[] = [
    {
      id: "open-now",
      title: "Open now",
      description: "Open a listing to see who can apply, what you’ll need and where to send it.",
      reviewed: `Reviewed ${OPEN_OPPORTUNITIES_REVIEWED}`,
      emptyMessage: "There are no confirmed open listings right now. Browse the funding and recurring resources below.",
      groups: [{
        entries: getOpenNowOpportunities().map((item) => ({ kind: "current", item })),
      }],
    },
    {
      id: "application-outages",
      title: "Applications temporarily unavailable",
      description: "These programs report application outages. Check the official program for restored access.",
      reviewed: `Checked ${OPEN_OPPORTUNITIES_REVIEWED}`,
      groups: [{
        entries: getUnavailableOpportunities().map((item) => ({ kind: "current", item })),
      }],
    },
    {
      id: "campus-nominations",
      title: "Confirm Georgia Tech nomination availability",
      description: "These scholarships require a campus nomination. Ask Prestigious Fellowships Advising about Georgia Tech’s deadline before you apply.",
      reviewed: `Checked ${OPEN_OPPORTUNITIES_REVIEWED}`,
      link: {
        href: "https://www.success.gatech.edu/prestigious-fellowships/",
        label: "Georgia Tech Prestigious Fellowships Advising",
      },
      groups: [{
        entries: getNominationOpportunities().map((item) => ({ kind: "current", item })),
      }],
    },
    {
      id: "scholarships",
      title: "Scholarships and enrichment",
      description: "See each listing for its verification date. Confirm current eligibility and deadlines on the official program page before applying.",
      groups: [
        {
          id: "undergraduate-funding",
          title: "For undergraduate and pre-health students",
          entries: funding.filter(({ item }) => item.preMedRelevant),
        },
        {
          id: "professional-school-funding",
          title: "After professional-school acceptance or enrollment",
          entries: funding.filter(({ item }) => !item.preMedRelevant),
        },
      ],
    },
    {
      id: "opportunity-resources",
      title: "Directories and recurring resources",
      description: "Find current positions and watch for upcoming application cycles. Check the official source for availability and requirements.",
      reviewed: `Checked ${OPPORTUNITY_LINKS_REVIEWED}`,
      groups: nearTermOpportunityCategories.map((group) => ({
        id: opportunityGroupId(group.category),
        title: group.category,
        description: group.description,
        entries: group.items.map((item) => ({ kind: "resource", item })),
      })),
    },
  ];

  return (
    <SitePage warm>
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <header className="border-b border-gt-gold/50 pb-5">
          <ChapterGreeting>¡Adelante!</ChapterGreeting>
          <h1 className="text-4xl font-black text-gt-navy sm:text-5xl">Opportunities</h1>
          <p className="mt-3 leading-7 text-slate-700">
            Looking for a summer internship or a place to volunteer in Atlanta? We’ve gathered those opportunities here, along with research programs and scholarships.
          </p>
        </header>
        <OpportunityDirectory sections={sections} asOf={Date.now()} />
      </div>
    </SitePage>
  );
}

function opportunityGroupId(value: string) {
  const slug = value
    .toLocaleLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `opportunity-group-${slug}`;
}
