# PayRemind — Payment Reminder System
A full-stack payment reminder system for small businesses to track invoices and send payment follow-ups.

## Live Demo
**https://payment-reminder-iota.vercel.app**

## Features
- Dashboard with stats, pie chart, and overdue alerts
- Create, edit, delete, and view invoices
- Track payment status: Pending, Paid, Overdue, Reminder Sent
- Send real reminder emails via Resend
- Search by customer name or email
- Filter invoices by status
- Responsive UI — works on mobile and desktop

## Tech Stack
- **Framework:** Next.js 15 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** PostgreSQL via Neon + Prisma ORM
- **Email:** Resend
- **Validation:** Zod
- **Deployment:** Vercel

## Local Setup
1. Clone the repo: `git clone https://github.com/Kshitija2105/payment-reminder.git`
2. Install dependencies: `npm install`
3. Add `DATABASE_URL` and `RESEND_API_KEY` to `.env`
4. Run migrations: `npx prisma migrate dev`
5. Seed data: `npx tsx prisma/seed.ts`
6. Start dev server: `npm run dev`

## Architecture
- `src/app/api/` — REST API routes
- `src/components/` — Reusable UI components
- `src/lib/` — Prisma client, Resend, Zod schemas
- `prisma/` — Schema and seed data

## Key Engineering Decisions
- **Next.js App Router** for server-side rendering and clean routing
- **Prisma** for type-safe database queries with auto-generated types
- **Resend** over raw SMTP — zero config, reliable delivery
- **Zod** validation on both client and server
- **shadcn/ui** for accessible, consistent components

## KSHITIJA NANDA
## NSUT -2023UCM2301
