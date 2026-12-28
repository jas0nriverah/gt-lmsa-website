# Site maintenance

## Database and browser tests

Start a local PostgreSQL server and create a test database once. The integration and browser suites require a loopback host and a database name ending in `_test`. Use a separate database from development so the fixtures can create members, registrations, and sessions.

```sh
createdb -h localhost -p 5432 lmsa_test
export TEST_DATABASE_URL=postgresql://localhost:5432/lmsa_test
DATABASE_URL="$TEST_DATABASE_URL" npm run db:migrate
npm run test:integration
npx playwright install chromium
npm run test:e2e
```

Playwright starts its own local servers on ports 3100 and 3111 and uses synthetic member and officer sessions. To check Google sign-in itself, use the development OAuth client. [GitHub Actions](../.github/workflows/ci.yml) runs the test suites against PostgreSQL 17 and 18.

## Deployment

Set the variables listed in [.env.example](../.env.example) in Vercel’s environment settings. `TEST_DATABASE_URL` is for local tests and CI. Set `BETTER_AUTH_URL` to the public site origin and register the matching `/api/auth/callback/google` redirect URI with Google. Keep the auth secret and database credentials in the deployment’s secret store.

Apply [schema migrations](../migrations) with a database administrator connection. Add a new migration for each schema change because the runner checks the contents of previously applied migrations. For an approved remote migration, run `npm run db:migrate -- --approved-remote-migration` with the administrator’s `DATABASE_URL` in that shell.

The deployed app connects as `lmsa_app`, a dedicated login role with no elevated privileges or memberships. After provisioning the role and applying migrations, run the [runtime grant script](../scripts/runtime-role.sql) as the database administrator. Reapply it when table permissions change.

```sh
psql "$DATABASE_ADMIN_URL" -X -v ON_ERROR_STOP=1 -f scripts/runtime-role.sql
```

## Officer access

Sign-in at `/officer` is limited to existing, verified Google identities with an officer role. Public registration and implicit account linking are disabled. The website no longer creates profiles, reservations or check-in tickets.

For a chapter-approved officer with an existing linked Google identity, verify their Better Auth user ID and grant access using an administrator connection. The grant command cannot create an identity. A new identity requires separate administrator provisioning before sign-in. Never enable open registration to grant an officer role.

```sh
DATABASE_URL="$DATABASE_ADMIN_URL" npm run db:grant-officer -- VERIFIED_USER_ID --confirm
```

Public content belongs in source control. Keep member profiles, attendance records, and database backups private. Joining goes directly to Georgia Tech Engage. Keep the chapter URL in `src/lib/engage.ts`. For external registration, add the approved event ID and URL to `src/lib/external-event-rsvp.ts` and check the public event page. Historical member and attendance records remain private.

## Public content

The homepage shows up to two scheduled chapter events and three open featured opportunities. Use `featuredOnHome` in `src/lib/open-opportunities.ts` to nominate listings. Expired, unavailable and unconfirmed applications are excluded. Keep IDs stable for links from the homepage. Set `inAtlanta` for local placements and `hasStipend` for confirmed stipends. A category containing “paid” also qualifies. For eligibility by class year, include the specific year and whether it is current or rising in the searchable audience field. Resources are maintained separately in the resource categories, with deadlines and application details in Opportunities.
