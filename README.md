# LMSA+ at Georgia Tech

The Latino Medical Student Association Plus chapter at Georgia Tech connects pre-health students with mentorship, service, and professional opportunities. This repository powers the chapter website and its member portal.

[Visit the chapter website](https://www.gt-lmsa.com)

## What’s on the site

- **Students** can explore chapter events, pre-health resources, scholarships, and research opportunities.
- **Members** can sign in with Google, complete a profile, register for events, and access their check-in tickets.
- **Officers** can review membership requests, manage events and registrations, and record attendance.

The site uses Next.js, React, and TypeScript with Tailwind CSS. PostgreSQL stores member and event records, and Better Auth handles Google sign-in.

## Local development

Use Node.js 22 and a local PostgreSQL server. From the repository root, install dependencies and create your local configuration.

```sh
npm ci
cp .env.example .env.local
```

The example uses a local database named `lmsa_dev` on port 5432. If you use a different connection URL, update both `.env.local` and the migration command below. For Google sign-in, generate a secret with `openssl rand -hex 32`, set `BETTER_AUTH_SECRET`, and enter your Google web client credentials. Register `http://localhost:3000/api/auth/callback/google` as a redirect URI for that client.

```sh
createdb -h localhost -p 5432 lmsa_dev
DATABASE_URL=postgresql://localhost:5432/lmsa_dev npm run db:migrate
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check a change, run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.

## Maintaining the site

Chapter information, programs, and board profiles live in [site-data.ts](src/lib/site-data.ts). Edit current listings in [open-opportunities.ts](src/lib/open-opportunities.ts), including each program’s official source, eligibility, and deadline. Confirm event details and board photos with chapter officers before publishing.

See the [maintenance guide](docs/maintenance.md) for database tests, deployment configuration, and officer access.
