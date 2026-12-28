import type { OpenOpportunity } from "@/lib/open-opportunities";
import type { OpportunityStatus, Resource, ScholarshipOpportunity } from "@/lib/site-types";
import { OpenOpportunityCard } from "./OpenOpportunityCard";
import { OpportunityRow, OpportunitySourceLink } from "./OpportunityRow";

export type DirectoryEntry =
  | { kind: "current"; item: OpenOpportunity }
  | { kind: "scholarship"; item: ScholarshipOpportunity }
  | { kind: "resource"; item: Resource };

const scholarshipStatuses: Record<OpportunityStatus, string> = {
  open: "Open",
  upcoming: "Upcoming",
  recurring: "Recurring",
  closed: "Closed",
  "verify-current-cycle": "Verify current cycle",
};

export function OpportunityDirectoryEntry({ entry }: { entry: DirectoryEntry }) {
  if (entry.kind === "current") {
    return <OpenOpportunityCard opportunity={entry.item} />;
  }

  if (entry.kind === "scholarship") {
    const { item } = entry;
    return (
      <OpportunityRow
        title={item.name}
        organization={item.organization}
        category={item.category}
        deadline={item.deadline}
        status={scholarshipStatuses[item.status]}
      >
        <p className="max-w-3xl">{item.description}</p>
        <dl className="grid max-w-3xl gap-3">
          <div>
            <dt className="font-bold text-gt-navy">Who it’s for</dt>
            <dd>{item.audience}</dd>
          </div>
          <div>
            <dt className="font-bold text-gt-navy">Eligibility summary</dt>
            <dd>{item.eligibility}</dd>
          </div>
          {item.benefit ? (
            <div>
              <dt className="font-bold text-gt-navy">Award or benefit</dt>
              <dd>{item.benefit}</dd>
            </div>
          ) : null}
          <div>
            <dt className="font-bold text-gt-navy">LMSA membership</dt>
            <dd>{item.lmsaMembershipRequired ? "Required for the listed cycle" : "Not listed as required"}</dd>
          </div>
        </dl>
        <p className="text-xs font-semibold text-slate-600">Last verified {item.lastVerified}</p>
        <OpportunitySourceLink href={item.sourceUrl}>Check official source</OpportunitySourceLink>
      </OpportunityRow>
    );
  }

  const { item } = entry;
  return (
    <OpportunityRow
      title={item.title}
      organization={item.organization}
      category={item.category}
    >
      <p className="max-w-3xl">{item.description}</p>
      {item.timeSensitive ? <p className="text-xs font-semibold text-gt-dark-gold">Time-sensitive</p> : null}
      <OpportunitySourceLink href={item.href}>Visit official resource</OpportunitySourceLink>
    </OpportunityRow>
  );
}
