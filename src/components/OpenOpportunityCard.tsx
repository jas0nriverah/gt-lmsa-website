import type { OpenOpportunity } from "@/lib/open-opportunities";
import { OpportunityRow, OpportunitySourceLink } from "./OpportunityRow";

export function OpenOpportunityCard({ opportunity }: { opportunity: OpenOpportunity }) {
  return (
    <OpportunityRow
      id={opportunity.id}
      title={opportunity.title}
      organization={opportunity.organization}
      category={opportunity.category}
      deadline={opportunity.deadline}
      deadlineLabel={opportunity.applicationUnavailableReason ? "Published deadline" : "Deadline"}
    >
      {opportunity.applicationUnavailableReason ? (
        <p className="max-w-3xl border-l-2 border-gt-gold pl-3 font-semibold text-gt-navy">
          {opportunity.applicationUnavailableReason}
        </p>
      ) : null}
      <p className="max-w-3xl">{opportunity.summary}</p>
      <p className="max-w-3xl">
        <strong className="text-gt-navy">Who it’s for</strong>{" "}
        {opportunity.audience}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-8">
        <OpportunityDetailsList title="Requirements" items={opportunity.eligibility} />
        <OpportunityDetailsList title="What to prepare" items={opportunity.applicationChecklist} />
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <OpportunitySourceLink href={opportunity.sourceUrl}>
          {opportunity.applicationUnavailableReason ? "Check official program status" : "Check official details"}
        </OpportunitySourceLink>
        {opportunity.secondarySourceUrl ? (
          <OpportunitySourceLink href={opportunity.secondarySourceUrl}>
            More eligibility and application info
          </OpportunitySourceLink>
        ) : null}
      </div>
    </OpportunityRow>
  );
}

function OpportunityDetailsList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="font-bold text-gt-navy">{title}</p>
      <ul className="mt-1.5 list-disc space-y-1 pl-5">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}
