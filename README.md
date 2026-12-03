# LMSA+ at Georgia Tech

The Latino Medical Student Association Plus chapter at Georgia Tech connects pre-health students with mentorship, service, and professional opportunities. This repository powers the chapter website and its member portal.

[Visit the chapter website](https://www.gt-lmsa.com)

## What’s on the site

- **Students** can explore chapter events, pre-health resources, scholarships, and research opportunities.
- **Members** can sign in with Google, complete a profile, register for events, and access their check-in tickets.
- **Officers** can review membership requests, manage events and registrations, and record attendance.

The site uses Next.js, React, and TypeScript with Tailwind CSS. PostgreSQL stores member and event records, and Better Auth handles Google sign-in.

## How officers use the AI agent

We built the AI agent for non-technical users so chapter officers can manage the website in plain language. It automatically refreshes scholarships, other pre-health opportunities, and chapter event listings. It also sends email announcements to recipients the officers select.

For example, an officer can give the agent a study session’s date, time, location, and RSVP link in one request. The agent publishes the event and emails the invitation. This cuts down the time officers spend checking deadlines, editing pages, and copying event details into emails.

## Maintaining the site

Chapter information, programs, and board profiles live in [site-data.ts](src/lib/site-data.ts). Edit current listings in [open-opportunities.ts](src/lib/open-opportunities.ts), including each program’s official source, eligibility, and deadline. Confirm event details and board photos with chapter officers before publishing.

See the [maintenance guide](docs/maintenance.md) for database tests, deployment configuration, and officer access.
