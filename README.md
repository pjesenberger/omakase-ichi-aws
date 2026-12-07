# Omakase Ichi

Restaurant booking website (Next.js + PostgreSQL), hosted on AWS.

- Website: AWS Amplify Hosting
- Database: AWS RDS for PostgreSQL

## Run locally

1. Install Node.js 20+ and pnpm (`npm i -g pnpm`)
2. `pnpm install`
3. Create `.env.local` with the settings below
4. `pnpm dev`
5. Open http://localhost:3000

## Settings (.env.local)

```
DATABASE_URL=postgres://user:password@host:5432/omakase
SESSION_SECRET=a long random string
EMAILJS_SERVICE_ID=...
EMAILJS_TEMPLATE_ID=...
EMAILJS_PUBLIC_KEY=...
EMAILJS_PRIVATE_KEY=...
```

For a local database without SSL add `DATABASE_SSL=off`.

## Database

The tables and rules are in `db/schema.sql`. Run it once on the database:

```
psql "$DATABASE_URL" -f db/schema.sql
```

Passwords are hashed with scrypt. The login session is a signed cookie (`SESSION_SECRET`).
