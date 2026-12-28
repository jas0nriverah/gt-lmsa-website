"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { OpportunityDirectoryEntry, type DirectoryEntry } from "./OpportunityDirectoryEntry";
import { OpportunitySourceLink } from "./OpportunityRow";

export interface DirectorySection {
  id: string;
  title: string;
  description: string;
  reviewed?: string;
  emptyMessage?: string;
  link?: { href: string; label: string };
  groups: {
    id?: string;
    title?: string;
    description?: string;
    entries: DirectoryEntry[];
  }[];
}

// Use explicit terms from the source categories and scholarship names. A new
// category without a matching topic remains filterable by its source label.
const topicRules = [
  ["Research & internships", /\b(?:research|internships?)\b/i],
  ["Scholarships & financial aid", /\b(?:scholarships?|financial aid|fee assistance|funding|fellowships?)\b/i],
  ["Pre-health preparation & clinical exposure", /\b(?:health professions preparation|clinical exposure|clinical observation|summer program)\b/i],
  ["Leadership & community service", /\b(?:leadership|community service)\b/i],
  ["Hospital & clinic volunteering", /\b(?:hospital|clinic)(?: and hospital)? (?:volunteering|community service)\b/i],
] as const;

function normalize(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function indexEntry(entry: DirectoryEntry) {
  const category = entry.item.category;
  const topicSource = entry.kind === "scholarship" ? category + " " + entry.item.name : category;
  const topics: string[] = topicRules
    .filter(([, pattern]) => pattern.test(topicSource))
    .map(([topic]) => topic);
  if (!topics.length) {
    topics.push(category);
  }

  const { item } = entry;
  const commonFields = [item.organization, category, ...topics];
  switch (entry.kind) {
    case "current":
      return {
        entry,
        key: entry.item.id,
        topics,
        text: normalize([
          ...commonFields,
          entry.item.title,
          entry.item.audience,
          entry.item.summary,
          entry.item.deadline,
          entry.item.applicationUnavailableReason,
          ...entry.item.eligibility,
          ...entry.item.applicationChecklist,
        ].join(" ")),
      };
    case "scholarship":
      return {
        entry,
        key: entry.item.name,
        topics,
        text: normalize([
          ...commonFields,
          entry.item.name,
          entry.item.audience,
          entry.item.description,
          entry.item.eligibility,
          entry.item.benefit,
          entry.item.deadline,
          entry.item.status,
        ].join(" ")),
      };
    case "resource":
      return {
        entry,
        key: entry.item.href,
        topics,
        text: normalize([...commonFields, entry.item.title, entry.item.description].join(" ")),
      };
  }
}

const openFilters = {
  local: "Atlanta",
  paid: "Paid or stipend",
  soon: "Due within 30 days",
} as const;
type OpenFilter = keyof typeof openFilters;

function matchesFilter(entry: DirectoryEntry, filter: OpenFilter, asOf: number) {
  if (entry.kind !== "current") return false;
  const { item } = entry;
  switch (filter) {
    case "local": return item.inAtlanta;
    case "paid": return item.hasStipend || /\bpaid\b/i.test(item.category);
    case "soon": return item.deadlineAt && Date.parse(item.deadlineAt) <= asOf + 30 * 86_400_000;
  }
}

export function OpportunityDirectory({ sections, asOf }: { sections: DirectorySection[]; asOf: number }) {
  const [filters, setFilters] = useState<OpenFilter[]>([]);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const directoryRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const { indexedSections, topics } = useMemo(() => {
    const topics = new Set<string>();
    const indexedSections = sections.map((section) => ({
      ...section,
      groups: section.groups.map((group) => ({
        ...group,
        entries: group.entries.map((entry) => {
          const indexedEntry = indexEntry(entry);
          indexedEntry.topics.forEach((topic) => topics.add(topic));
          return indexedEntry;
        }),
      })),
    }));
    return { indexedSections, topics: Array.from(topics).sort() };
  }, [sections]);

  useEffect(() => {
    function openLinkedEntry() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target instanceof HTMLDetailsElement && directoryRef.current?.contains(target)) {
        target.open = true;
      }
    }

    openLinkedEntry();
    window.addEventListener("hashchange", openLinkedEntry);
    return () => window.removeEventListener("hashchange", openLinkedEntry);
  }, []);

  const normalizedQuery = normalize(query);
  const terms = normalizedQuery ? normalizedQuery.split(" ") : [];
  const hasFilters = Boolean(normalizedQuery || topic || filters.length);
  const visibleSections = indexedSections.map((section) => {
    const groups = section.groups.map((group) => ({
      ...group,
      entries: group.entries.filter((entry) =>
        (!filters.length || (section.id === "open-now" && filters.every(filter => matchesFilter(entry.entry, filter, asOf)))) &&
        (!topic || entry.topics.includes(topic)) && terms.every((term) => entry.text.includes(term)),
      ),
    })).filter((group) => group.entries.length > 0);
    return { ...section, groups, count: groups.reduce((sum, group) => sum + group.entries.length, 0) };
  }).filter((section) => section.count > 0 || (!hasFilters && section.emptyMessage));
  const resultCount = visibleSections.reduce((sum, section) => sum + section.count, 0);

  function clearFilters() {
    setQuery("");
    setTopic("");
    setFilters([]);
    searchRef.current?.focus();
  }

  return (
    <div ref={directoryRef} className="mt-5">
      <div role="search" aria-label="Opportunities directory">
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          <label className="min-w-0 text-sm font-bold text-gt-navy">
            Search opportunities
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder="Program, class year, or keyword"
              className="mt-1 block min-h-11 w-full rounded-md border border-slate-500 bg-white px-3 py-2 text-base font-normal text-slate-900 placeholder:text-slate-600"
            />
          </label>
          <label className="min-w-0 text-sm font-bold text-gt-navy">
            Filter by topic
            <select
              value={topic}
              onChange={(event) => setTopic(event.currentTarget.value)}
              className="mt-1 block min-h-11 w-full rounded-md border border-slate-500 bg-white px-3 py-2 text-base font-normal text-slate-900"
            >
              <option value="">All topics</option>
              {topics.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
            </select>
          </label>
        </div>
        <fieldset className="mt-4">
          <legend className="text-sm font-semibold text-gt-navy">Open application filters</legend>
          <div className="flex flex-wrap gap-x-5">
            {(Object.keys(openFilters) as OpenFilter[]).map(key => (
              <label key={key} className="flex min-h-10 cursor-pointer items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  className="size-4 accent-gt-navy"
                  checked={filters.includes(key)}
                  onChange={event => setFilters(event.target.checked
                    ? [...filters, key] : filters.filter(filter => filter !== key))}
                />
                {openFilters[key]}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-1 flex min-h-8 flex-wrap items-center justify-between gap-x-4">
          <p role="status" aria-atomic="true" className="text-sm text-slate-700">
            {resultCount} {resultCount === 1 ? "listing" : "listings"}
          </p>
          {query || topic || filters.length ? (
            <button
              type="button"
              onClick={clearFilters}
              className="text-link min-h-8 cursor-pointer rounded-sm px-1 text-sm font-bold"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {!hasFilters ? (
        <nav aria-label="Opportunity sections" className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
          <a href="#open-now" className="text-link rounded-sm py-2">Open now</a>
          <a href="#scholarships" className="text-link rounded-sm py-2">Scholarships</a>
          <a href="#opportunity-resources" className="text-link rounded-sm py-2">
            Directories and resources
          </a>
        </nav>
      ) : null}

      {resultCount === 0 && hasFilters ? (
        <p className="mt-6 text-slate-700">No matching opportunities. Try clearing a filter or changing your search.</p>
      ) : null}

      <div className="mt-8 space-y-10 sm:space-y-12">
        {visibleSections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-28" aria-labelledby={section.id + "-heading"}>
            <div className="mb-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 id={section.id + "-heading"} className="text-2xl font-bold text-gt-navy sm:text-3xl">
                  {section.title}
                  {section.id === "open-now" ? (
                    <span className="ml-2 text-base font-semibold text-gt-dark-gold sm:ml-3 sm:text-lg">
                      <span aria-hidden="true">· </span>{" "}{section.count}
                      <span className="sr-only"> {section.count === 1 ? "listing" : "listings"}</span>
                    </span>
                  ) : null}
                </h2>
                {section.reviewed ? (
                  <p className="text-xs font-semibold text-gt-dark-gold">{section.reviewed}</p>
                ) : null}
              </div>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">{section.description}</p>
              {section.link ? (
                <p className="mt-2 text-sm">
                  <OpportunitySourceLink href={section.link.href}>{section.link.label}</OpportunitySourceLink>
                </p>
              ) : null}
            </div>
            {section.count === 0 ? <p className="text-sm text-slate-700">{section.emptyMessage}</p> : null}
            <div className="space-y-6 sm:space-y-8">
              {section.groups.map((group) => (
                <div key={group.id ?? section.id} id={group.id} className="scroll-mt-28">
                  {group.title ? (
                    <h3 className="mb-2 text-lg font-bold text-gt-navy">{group.title}</h3>
                  ) : null}
                  {group.description ? (
                    <p className="mb-3 max-w-3xl text-sm leading-6 text-slate-700">{group.description}</p>
                  ) : null}
                  <ul role="list" className="divide-y divide-gt-gold/35 border-y border-gt-gold/55">
                    {group.entries.map(({ entry, key }) => (
                      <li key={key}><OpportunityDirectoryEntry entry={entry} /></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
