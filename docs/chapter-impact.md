# Maintaining events and chapter impact

`src/lib/chapter-impact.ts` holds approved public event recaps and the monthly planning themes. `/events` and `/impact` share the same recap component, and the homepage uses a short impact preview. Navigation and the sitemap include `/impact`.

## Current content

The four Fall 2026 events were confirmed by the chapter president on December 30, 2026. Interest meeting attendance was independently read from Georgia Tech Engage management: **22 Attended**. Mixer and NextGen dates were checked against the site's published event records. The mixer involved **11 medical students** and **approximately 30 undergraduates**, as confirmed by the president; the estimate is not presented as a precise total. NextGen involved **four LMSA+ volunteers and eight visiting students**, reported by the president. The collaborative December 9 study session has **13 RSVPs** in the chapter attendance summary; actual attendance remains unverified. RSVPs are never labeled attendance.

The Spring 2027 themes come from the president's discussion plan: January healthcare literacy/navigation, February cardiovascular health, March women's health, April equity/access, and an optional May mental-health activity after finals. January–April aim for two member meetings and one community initiative each month. Partner correspondence establishes planning conversations, not finalized dates, hosts, training providers, or event commitments. Tentative calendar holds are not public scheduled events. The annual plan remains open for executive-team discussion.

## After each activity

1. Keep attendance and training completion in Engage or the executive team's private records. The team is responsible for its own check-in and feedback forms; this change creates no forms or collection endpoint.
2. Review the event date, partner, actual volunteer count, volunteer hours, and people reached. Record how each number was obtained. Count individuals, households, referrals, and services separately; a referral is not a completed service. Do not add attendance across events and call the result unique people served.
3. Add a `ChapterRecap` with stable ID, date, summary, metrics, and a plain-language `dataNote`. Use `recorded`, `reported`, `estimated`, or `rsvp` for each metric. Missing attendance stays missing; zero is not a placeholder. Add reviewed monthly recaps under that month's `recaps` array to populate “What happened this month.”
4. Add only approved event photos under `photos`, with meaningful alt text and a caption. The existing study-session image is labeled as an event poster, not an event photograph. Store additional approved website assets under `public/events/`.
5. Request optional participant/partner feedback about usefulness, learning, unmet needs, and improvements. Only add verbatim reflections when permission to publish is recorded. Use an approved attribution or an anonymous role; `permissionToPublish: false` entries are excluded by the recap component. Keep private health details and individual attendance records out of this file and source control.
6. Publish reviewed aggregate results and photos through the normal PR, CI, and Vercel release path. Do not publish private Gmail links, internal document links, private contact details, attendee lists, or speculative outcomes.

`withRecapCalendarEvents` deduplicates the fall database events by platform ID and adds the approved archive dates, including the study session, even when the database is unavailable. It does not create database records or modify attendance. Keep upcoming event management and historical recap reporting distinct. Future recaps should be added to the appropriate semester/month collection and calendar mapping after review; do not change fall totals to include future events.

No event photographs or participant feedback were supplied for the four fall recaps. The site leaves those absent and supports adding them later without invented quotes or stock images standing in for actual activities.
