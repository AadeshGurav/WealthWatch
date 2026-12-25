# WealthWatch

A mobile-first expense tracker with categories, private entries and spending charts. Inside the app it is called ExpenseSync.

**Status: prototype.** Expenses are kept in memory, so they are lost when the server restarts. The PostgreSQL schema exists, but only login sessions use the database so far. Bank and UPI sync is simulated.

## What works

- Add an expense and mark it as private
- Charts of spending by category
- Light and dark themes

The API can also edit and delete expenses, add categories and set budgets, but there are no screens for these yet.

## Run it

It uses Replit's login, so it is easiest to run on Replit. Elsewhere you need these variables:

| Variable | What it is |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection |
| `SESSION_SECRET` | Any long random string |
| `REPLIT_DOMAINS`, `REPL_ID` | From your Replit app |

```bash
npm install
npm run db:push
npm run dev      # http://localhost:5000
```

## Built with

React, TypeScript, Vite, Tailwind CSS, Recharts, Express, Drizzle ORM and PostgreSQL.

`client/` is the app, `server/` is the API, and `shared/schema.ts` holds the types both use.

Made by [Aadesh Gurav](https://aadeshgurav.online).
