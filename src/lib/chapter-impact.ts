import type { ChapterEvent } from "./site-types";
import { FIRST_CHAPTER_EVENT } from "./first-chapter-event";
import { finalsStudySessionCollaborators, finalsStudySessionEvent } from "./finals-study-session";

export type ImpactMetric = {
  value: number;
  label: string;
  basis: "recorded" | "reported" | "estimated" | "rsvp";
};

export type RecapPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export type CommunityFeedback = {
  quote: string;
  attribution: string;
  permissionToPublish: boolean;
};

export type ChapterRecap = {
  id: string;
  platformId?: string;
  title: string;
  date: string;
  displayDate: string;
  category: string;
  summary: string;
  metrics: ImpactMetric[];
  dataNote: string;
  collaborators?: string[];
  source?: { label: string; href: string };
  photos: RecapPhoto[];
  feedback: CommunityFeedback[];
};

/** Aggregate counts approved by the president December 30, 2026.
 * Interest meeting: 22 Attended independently read in Engage management.
 * Study session: 13 RSVPs from the chapter attendance summary, not attendance.
 * Never sum these metrics into a unique-member or total-community-reach claim.
 */
export const fall2026Recaps: ChapterRecap[] = [
  {
    id: "interest-meeting-2026-10-15",
    platformId: FIRST_CHAPTER_EVENT.platformId,
    title: "LMSA+ Interest Meeting",
    date: "2026-10-15",
    displayDate: "October 15, 2026",
    category: "Chapter connection",
    summary: "Our first gathering brought students together to meet the executive board, learn about LMSA+, and share ideas for service, mentorship, and professional development.",
    metrics: [{ value: 22, label: "recorded attendees", basis: "recorded" }],
    dataNote: "Attendance recorded in Georgia Tech Engage.",
    source: { label: "View the Engage event", href: FIRST_CHAPTER_EVENT.engageUrl },
    photos: [],
    feedback: [],
  },
  {
    id: "lmsa-mixer-2026-11-04",
    platformId: "363cf802-17ba-4563-9be6-69674c835473",
    title: "LMSA+ Mixer",
    date: "2026-11-04",
    displayDate: "November 4, 2026",
    category: "Mentorship & networking",
    summary: "An evening with Emory and Georgia Tech connecting undergraduate pre-health students with medical students for conversation, shared experiences, and a Q&A about the path to medicine.",
    metrics: [
      { value: 11, label: "medical students", basis: "reported" },
      { value: 30, label: "undergraduate attendees", basis: "estimated" },
    ],
    dataNote: "Medical-student count reported by the chapter; undergraduate turnout is approximate.",
    source: { label: "View the event details", href: "/events/363cf802-17ba-4563-9be6-69674c835473" },
    photos: [],
    feedback: [],
  },
  {
    id: "nextgen-campus-visit-2026-11-10",
    platformId: "f4359470-2b7e-4310-995b-a7f8aceb9cd8",
    title: "NextGen Atlanta campus visit",
    date: "2026-11-10",
    displayDate: "November 10, 2026",
    category: "Community service",
    summary: "LMSA+ volunteers welcomed students from Next Generation Men & Women to Georgia Tech, sharing campus life and pathways into college, STEM, and healthcare.",
    metrics: [
      { value: 4, label: "LMSA+ volunteers", basis: "reported" },
      { value: 8, label: "NextGen students supported", basis: "reported" },
    ],
    dataNote: "Volunteer and student counts reported by the chapter.",
    collaborators: ["Next Generation Men & Women"],
    source: { label: "About NextGen Atlanta", href: "https://nextgenatl.org/" },
    photos: [],
    feedback: [],
  },
  {
    id: finalsStudySessionEvent.id,
    title: "Collaborative finals study session",
    date: finalsStudySessionEvent.startDate!,
    displayDate: "December 9, 2026",
    category: "Academic support & community",
    summary: "A shared study space to prepare for finals, connect across student organizations, and recharge with food, activities, and encouragement.",
    metrics: [{ value: 13, label: "RSVPs", basis: "rsvp" }],
    dataNote: "RSVP count from the chapter attendance summary. Actual attendance has not been verified.",
    collaborators: finalsStudySessionCollaborators.map(({ name }) => name),
    photos: [{ ...finalsStudySessionEvent.image!, caption: "The original event poster, shared by the collaborating organizations." }],
    feedback: [],
  },
];

export type MonthlyFocus = {
  id: string;
  month: string;
  theme: string;
  introduction: string;
  memberMeetings: string[];
  service: string;
  connections: string[];
  optional?: boolean;
  /** Add completed recaps only after the activity and its counts are reviewed. */
  recaps: ChapterRecap[];
};

/** Discussion themes from the president's Spring 2027 plan.
 * These are ideas, not scheduled events. No tentative dates, private email links,
 * contact details, or unconfirmed host commitments are published.
 */
export const spring2027Focus: MonthlyFocus[] = [
  {
    id: "january-2027",
    month: "January",
    theme: "Healthcare literacy & navigation",
    introduction: "Build confidence finding care, asking questions, and connecting families with resources.",
    memberMeetings: ["Healthcare navigation workshop", "Bilingual communication practice & member connection"],
    service: "A bilingual community activity about navigating healthcare and finding a next step toward care.",
    connections: ["Hispanic Health Coalition of Georgia: conversation requested", "LaAmistad: potential host; approval pending"],
    recaps: [],
  },
  {
    id: "february-2027",
    month: "February",
    theme: "Cardiovascular health",
    introduction: "Connect practical learning with heart-health education in the community.",
    memberMeetings: ["A skills-training session", "Heart-health trivia & case discussion"],
    service: "Heart-health education and support for a partner-led blood pressure screening and referral activity.",
    connections: ["Cobb & Douglas Public Health: outreach planning; site and date pending"],
    recaps: [],
  },
  {
    id: "march-2027",
    month: "March",
    theme: "Women’s health",
    introduction: "Learn from health professionals and prepare to share useful preventive-care information.",
    memberMeetings: ["Women’s health speaker conversation", "Prevention myth-busting & service preparation"],
    service: "Bilingual preventive-health education shaped around a community partner’s needs.",
    connections: ["Hispanic Health Coalition of Georgia: exploring collaboration; details pending"],
    recaps: [],
  },
  {
    id: "april-2027",
    month: "April",
    theme: "Health equity & access to care",
    introduction: "Explore barriers to care and how students can support community-led solutions.",
    memberMeetings: ["Public-health careers panel", "Healthcare access case challenge"],
    service: "A partner-led community resource activity focused on access barriers and local support.",
    connections: ["Cobb & Douglas Public Health: exploring outreach; site and date pending"],
    recaps: [],
  },
  {
    id: "may-2027",
    month: "May",
    theme: "Mental health awareness",
    introduction: "An optional extension after finals, focused on emotional well-being and supportive resources.",
    memberMeetings: ["Optional youth mental-health preparation after finals"],
    service: "A bilingual mental-health workshop for youth and families, with topics and logistics developed alongside community partners.",
    connections: ["Ser Familia: interested in collaborating; event details pending", "St. Thomas the Apostle: planning conversation pending; hosting not confirmed"],
    optional: true,
    recaps: [],
  },
];

export function metricValue(metric: ImpactMetric): string {
  return `${metric.basis === "estimated" ? "≈" : ""}${metric.value}`;
}

/** Preserve live event details while making all approved recaps calendar-visible. */
export function withRecapCalendarEvents(events: ChapterEvent[]): ChapterEvent[] {
  const archivedPlatformIds = new Set(fall2026Recaps.map(recap => recap.platformId).filter(Boolean));
  const archivedIds = new Set(fall2026Recaps.map(recap => recap.id));
  return [
    ...events.filter(event => !archivedPlatformIds.has(event.id) && !archivedIds.has(event.id)),
    ...fall2026Recaps.map((recap): ChapterEvent => ({
      id: recap.id,
      title: recap.title,
      category: recap.category,
      description: recap.summary,
      scope: "chapter",
      status: "past",
      displayDate: recap.displayDate,
      startDate: recap.date,
      endDate: recap.date,
      detailsUrl: `/impact#${recap.id}`,
      registrationStatus: "not-required",
    })),
  ];
}
