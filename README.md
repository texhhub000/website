# Hirely

An Indian job marketplace prototype built with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No third-party keys are needed for the demo.

## Included static-preview flows

- Search demo jobs by title, skill, company, location, job type, category, and minimum salary.
- Open job details, save roles, and submit applications.
- Use the employer demo to publish a job and view recent applications.
- Update demo applications through Applied, Shortlisted, Interview, and Rejected states.
- Use the admin demo to inspect sample marketplace metrics and review example submissions.
- Saved jobs and the demo candidate name are stored in the browser. GitHub Pages hosts the frontend-only preview; server-side persistence is intentionally unavailable in this deployment.

The demo portals are not an authentication system. Their sample dashboards and metrics are illustrative; there is no production identity, authorization, moderation, or payment service behind them.

## Production integrations still required

The current repository is a runnable product prototype, not a production-ready recruitment marketplace. Before handling real candidate or employer data, replace the local JSON demo store with a managed PostgreSQL/Supabase database, add authenticated server-side role and ownership checks, and configure the required providers:

- Supabase Auth and Storage for verified accounts, resumes, and company documents.
- Razorpay for subscription checkout and verified payment webhooks.
- Email/SMS/WhatsApp providers for OTPs, alerts, and notifications.
- Durable messaging, interview scheduling, moderation, audit logging, rate limiting, and operational monitoring.

Never put service-role, payment, or messaging credentials in client-side environment variables.

## Scripts

```bash
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```
