# Contributing to KilimoLink

Thanks for helping improve the Nairobi food-resilience marketplace. KilimoLink is maintained by a small team (primary maintainer: @geraldkombo), so focused, tested changes are especially welcome.

## Getting started

Prerequisites: Node 22, npm. Postgres and Redis are optional for local web development (the web app falls back to a built-in demo dataset without an API).

```bash
# Backend
cd kilimolink/backend
npm install --legacy-peer-deps
copy .env.example .env        # Windows; on macOS/Linux use cp
# set DATABASE_URL and a strong JWT_SECRET in .env
npx prisma generate && npx prisma db push
npm run prisma:seed           # demo farmers, products, KNBS sample data
npm run start                 # http://localhost:3000/api/v1 (Swagger: /api/v1/docs)

# Web (separate terminal)
cd kilimolink/web
npm install
npm run dev                   # http://localhost:5173
```

## Before opening a pull request

1. Keep the change focused; one feature or fix per pull request.
2. Add or update tests for behavior changes. Every new feature ships with tests.
3. Run the checks locally — CI runs the same suites on every push:
   - Backend: `cd kilimolink/backend && npm test`
   - Web: `cd kilimolink/web && npm run test`
   - Builds: `npm run build` in each app.
4. Keep TypeScript strict-clean and API routes under `/api/v1`.
5. Never commit secrets. Use `.env` locally; `.env.example` files may only contain placeholders. See [SECURITY.md](SECURITY.md).

## Good first issues

Look for issues labelled `good first issue` — e.g. Edge Functions contract tests, KNBS/AFA data-refresh scripting, and documentation fixes. If an issue is unclear, comment and ask before starting.

## Conduct

Participation is covered by our [Code of Conduct](CODE_OF_CONDUCT.md): be respectful, constructive, and professional.
