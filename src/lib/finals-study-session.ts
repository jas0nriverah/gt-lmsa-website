import type { ActionLink, ChapterEvent } from "./site-types";

export const finalsStudySessionEvent: ChapterEvent = {
  id: "finals-study-session-2026-12-09",
  title: "Semesterly Finals Study Session",
  category: "Study session",
  status: "confirmed",
  displayDate: "Wednesday, December 9, 2026",
  startDate: "2026-12-09",
  endDate: "2026-12-09",
  time: "11 AM–6 PM ET",
  location: "IC 105",
  description:
    "Join our semesterly finals study session. Food, snacks, refreshments, activities, and prizes will be provided.",
  scope: "chapter",
  detailsUrl: "/events#finals-study-session-2026-12-09",
  registrationStatus: "not-required",
  image: {
    src: "/events/finals-study-session-2026.jpg",
    alt: "Denim-themed Study Sesh poster with event details and collaborating Georgia Tech organizations.",
  },
};

export const finalsStudySessionLink: ActionLink = {
  label: "Finals study session · December 9",
  description:
    "Wednesday · 11 AM–6 PM · IC 105 · Food, activities, and prizes provided.",
  href: finalsStudySessionEvent.detailsUrl,
  status: "active",
  category: "Events",
  featured: true,
  endDate: finalsStudySessionEvent.endDate,
};

export const finalsStudySessionCollaborators = [
  { name: "FirstGen at GT", handle: "firstgen_gt" },
  { name: "Georgia Tech Lambdas", handle: "gatechlambdas" },
  { name: "GT LMSA+", handle: "lmsaplusgatech" },
  { name: "Lambda Theta Alpha · Gamma Omega", handle: "lta_gammaomega" },
  { name: "Georgia Tech Latin American Student Organization", handle: "gt_laso" },
  { name: "Georgia Tech Hispanic Recruitment Team", handle: "gt_hrt" },
];
