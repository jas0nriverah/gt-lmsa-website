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

After the chapter approves an officer, have them sign in with Google. Use their verified Better Auth user ID and an administrator connection to grant access.

```sh
DATABASE_URL="$DATABASE_ADMIN_URL" npm run db:grant-officer -- VERIFIED_USER_ID --confirm
```

Public content belongs in source control. Keep member profiles, attendance records, and database backups private. The public interest form prepares an email for the student to send, while the member portal saves profile and registration information in PostgreSQL.
