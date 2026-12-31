import type { ChapterEvent } from "./site-types";
import { FIRST_CHAPTER_EVENT } from "./first-chapter-event";
import { finalsStudySessionCollaborators, finalsStudySessionEvent } from "./finals-study-session";

export type RecapPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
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
  collaborators?: string[];
  photos: RecapPhoto[];
  feedback: CommunityFeedback[];
};

/** Completed activities confirmed by the president, published event records,
 * and the official chapter/collaborator Instagram recaps. Public recaps are
 * narrative only; the president requested no attendance statistics or poster.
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
    photos: [
      {
        src: "/events/fall-2026/interest-meeting-presentation.jpg",
        alt: "Executive board members presenting the agenda at the LMSA+ interest meeting.",
        width: 1280,
        height: 720,
      },
      {
        src: "/events/fall-2026/interest-meeting-food.jpg",
        alt: "Interest-meeting attendees sharing pizza and refreshments in the classroom.",
        width: 1280,
        height: 720,
      },
      {
        src: "/events/fall-2026/interest-meeting-community.jpg",
        alt: "Students connecting and posing together during the LMSA+ interest meeting.",
        width: 1280,
        height: 720,
      },
    ],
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
    photos: [
      {
        src: "/events/fall-2026/mixer-group.jpg",
        alt: "LMSA+ Mixer attendees gathered for a group photo in front of the event presentation.",
        width: 3648,
        height: 2432,
      },
      {
        src: "/events/fall-2026/mixer-medical-students-raw.jpg",
        alt: "Medical students gathered together for a group photo at the LMSA+ Mixer.",
        width: 3648,
        height: 2432,
      },
      {
        src: "/events/fall-2026/mixer-conversation.jpg",
        alt: "Mixer attendees chatting and sharing food between activities.",
        width: 3648,
        height: 2432,
      },
      {
        src: "/events/fall-2026/mixer-panel.jpg",
        alt: "Attendees listening to medical student panelists during the LMSA+ Mixer.",
        width: 3648,
        height: 2432,
      },
      {
        src: "/events/fall-2026/mixer-connections.jpg",
        alt: "Three students posing together at the LMSA+ Mixer.",
        width: 3648,
        height: 2432,
      },
    ],
    feedback: [],
  },
  {
    id: "nextgen-campus-visit-2026-11-10",
    platformId: "f4359470-2b7e-4310-995b-a7f8aceb9cd8",
    title: "NextGen Atlanta campus visit",
    date: "2026-11-10",
    displayDate: "November 10, 2026",
    category: "Community service",
    summary: "LMSA+ volunteers welcomed students from Next Generation Men & Women to Georgia Tech, sharing campus life and pathways into college, STEM, and healthcare. Teachers highlighted how peer-led guidance helped students see college opportunities as attainable.",
    collaborators: ["Next Generation Men & Women"],
    photos: [
      {
        src: "/events/fall-2026/nextgen-group.jpg",
        alt: "NextGen students and LMSA+ volunteers gathered together during the Georgia Tech campus visit.",
        width: 2048,
        height: 1536,
      },
      {
        src: "/events/fall-2026/nextgen-welcome.jpg",
        alt: "NextGen students and LMSA+ volunteers in front of the Georgia Tech welcome presentation.",
        width: 4032,
        height: 3024,
      },
    ],
    feedback: [{
      quote: "Getting to see the new, clean rooms on campus stood out to me because it was a new experience for me.",
      attribution: "Visiting student · shared in the chapter’s NextGen recap",
      permissionToPublish: true,
    }],
  },
  {
    id: finalsStudySessionEvent.id,
    title: "Collaborative finals study session",
    date: finalsStudySessionEvent.startDate!,
    displayDate: "December 9, 2026",
    category: "Academic support & community",
    summary: "A shared study space to prepare for finals, connect across student organizations, and recharge with food, activities, and encouragement.",
    collaborators: finalsStudySessionCollaborators.map(({ name }) => name),
    photos: [],
    feedback: [],
  },
];

export type MonthlyFocus = {
  id: string;
  month: string;
  theme: string;
  /** Add reviewed results only after an activity actually takes place. */
  recaps: ChapterRecap[];
};

/** Exploratory themes only. No events, dates, providers, or prospective partners
 * have been approved for publication. The president requested theme-only copy.
 */
export const spring2027Focus: MonthlyFocus[] = [
  { id: "january-2027", month: "January", theme: "Healthcare literacy & navigation", recaps: [] },
  { id: "february-2027", month: "February", theme: "Cardiovascular health", recaps: [] },
  { id: "march-2027", month: "March", theme: "Women’s health", recaps: [] },
  { id: "april-2027", month: "April", theme: "Health equity & access to care", recaps: [] },
  { id: "may-2027", month: "May", theme: "Mental health awareness", recaps: [] },
];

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
      detailsUrl: events.find(event => event.id === recap.platformId || event.id === recap.id)?.detailsUrl ?? `/impact#${recap.id}`,
      registrationStatus: "not-required",
    })),
  ];
}
