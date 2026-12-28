"use client";

import { useId, useRef, useState } from "react";
import type { ResourceCategory } from "@/lib/site-types";

export function ResourceDirectory({ categories }: { categories: ResourceCategory[] }) {
  const searchId = useId();
  const categoryId = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const filteredCategories = categories
    .filter((group) => !activeCategory || group.category === activeCategory)
    .map((group) => {
      if (terms.length === 0) return group;

      const items = group.items.filter((resource) => {
        const searchable = [
          resource.title,
          resource.description,
          resource.organization,
          resource.category,
          group.category,
        ].join(" ").toLowerCase();
        return terms.every((term) => searchable.includes(term));
      });
      return { ...group, items };
    })
    .filter((group) => group.items.length > 0);
  const resultCount = filteredCategories.reduce((count, group) => count + group.items.length, 0);

  return (
    <div>
      <div role="search" aria-label="Resource directory">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:gap-5">
          <div>
            <label htmlFor={searchId} className="block text-sm font-semibold text-gt-navy">
              Search resources
            </label>
            <input
              ref={searchRef}
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. advising, MCAT, research"
              className="mt-1 block min-h-11 w-full rounded-md border border-slate-500 bg-white px-3 text-base text-gt-navy placeholder:text-slate-500"
            />
          </div>
          <div>
            <label htmlFor={categoryId} className="block text-sm font-semibold text-gt-navy">
              Category
            </label>
            <select
              id={categoryId}
              value={activeCategory}
              onChange={(event) => setActiveCategory(event.target.value)}
              className="mt-1 block min-h-11 w-full rounded-md border border-slate-500 bg-white px-3 text-base text-gt-navy"
            >
              <option value="">All categories</option>
              {categories.map(({ category }) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mt-2 flex min-h-10 flex-wrap items-center justify-between gap-x-4">
          <p role="status" className="text-sm text-slate-600">
            {resultCount === 0
              ? "No matching resources"
              : `${resultCount} ${resultCount === 1 ? "resource" : "resources"}`}
          </p>
          {query || activeCategory ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("");
                searchRef.current?.focus();
              }}
              className="text-link min-h-10 rounded-sm px-1 font-semibold"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-3 space-y-6">
        {filteredCategories.map((group) => (
          <section key={group.category}>
            <h2 className="border-b border-gt-gold/60 pb-2 text-xl font-bold text-gt-navy">
              {group.category}
            </h2>
            <ul role="list" className="divide-y divide-slate-200">
              {group.items.map((resource) => (
                <li
                  key={resource.href}
                  className="grid gap-x-5 gap-y-1 py-2.5 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:items-baseline"
                >
                  <a
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link w-fit rounded-sm font-semibold"
                  >
                    {resource.title} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <span className="text-sm text-slate-600">{resource.organization}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
