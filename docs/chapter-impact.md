# Maintaining events and chapter impact

`src/lib/chapter-impact.ts` holds approved public event recaps and the monthly planning themes. `/events` and `/impact` share the same recap component, and the homepage uses a short impact preview. Navigation and the sitemap include `/impact`.

## Current content

The Fall 2026 events were confirmed by the chapter president on December 30, 2026. Event dates and context were checked against Engage, the site's published event records, and the official chapter/collaborator Instagram posts. The president requested narrative recaps with **no attendance statistics, RSVP figures, large numerical highlights, or study-session poster/materials**. Do not insert an uncertain attendance estimate. Existing poster assets remain in the repository for historical links but are not displayed in the recap.

Public recap sources: [interest meeting](https://www.instagram.com/lmsaplusgatech/p/Det49GCjors/), [mixer](https://www.instagram.com/lmsaplus.emory/p/Dfaqa5yo4m2/), [NextGen and feedback](https://www.instagram.com/lmsaplusgatech/p/Df3AA81oN6q/), and [study-session collaboration](https://www.instagram.com/firstgen_gt/p/DgaL6XTxI69/). The NextGen student reflection was already published anonymously on the chapter's recap; no private comments or attendee identities are republished.

The Spring 2027 themes come from the president's discussion plan: January healthcare literacy/navigation, February cardiovascular health, March women's health, April equity/access, and May mental health. The president requested **themes only**, displayed continuously while scrolling. No meeting ideas, cadence, prospective partnerships, training providers, locations, or tentative dates are included. Everything remains open for executive-team discussion. Keep future event details out until the chapter explicitly approves them.

## After each activity

1. Keep attendance and training completion in Engage or the executive team's private records. The team is responsible for its own check-in and feedback forms; this change creates no forms or collection endpoint.
2. Review the event date, partner, actual volunteer count, volunteer hours, and people reached. Record how each number was obtained. Count individuals, households, referrals, and services separately; a referral is not a completed service. Do not add attendance across events and call the result unique people served.
3. Add a `ChapterRecap` with stable ID, date, source link, and a narrative summary. Current public recaps omit statistics at the president's request. Keep numbers in the executive team's private tracking records until publication is explicitly approved. Add reviewed monthly recaps under that month's `recaps` array.
4. Add only approved event photos under `photos`, with meaningful alt text and a caption. Do not restore the removed study-session poster/materials without an explicit request. Store additional approved website assets under `public/events/`.
5. Request optional participant/partner feedback about usefulness, learning, unmet needs, and improvements. Only add verbatim reflections when permission to publish is recorded. Use an approved attribution or an anonymous role; `permissionToPublish: false` entries are excluded by the recap component. Keep private health details and individual attendance records out of this file and source control.
6. Publish reviewed aggregate results and photos through the normal PR, CI, and Vercel release path. Do not publish private Gmail links, internal document links, private contact details, attendee lists, or speculative outcomes.

`withRecapCalendarEvents` deduplicates the fall database events by platform ID and adds the approved archive dates, including the study session, even when the database is unavailable. It does not create database records or modify attendance. Keep upcoming event management and historical recap reporting distinct. Future recaps should be added to the appropriate semester/month collection and calendar mapping after review; do not change fall totals to include future events.

No new event photographs were supplied. The site links to the official Instagram recaps and includes the already-published anonymous NextGen student reflection; it does not use stock images or invent feedback.
