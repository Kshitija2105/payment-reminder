# PayRemind — Payment Reminder System

A full-stack payment reminder system built as a take-home assignment.

## Live Demo
https://payment-reminder-iota.vercel.app

## Features
- Dashboard with invoice breakdown chart and overdue alerts
- Create, edit, delete, and view invoices
- Track payment status (Pending, Paid, Overdue, Reminder Sent)
- Send real reminder emails via Resend
- Search and filter invoices by name, email, or status
- Responsive design works on mobile and desktop

## Tech Stack
- Framework: Next.js 15 App Router
- Language: TypeScript
- Styling: Tailwind CSS + shadcn/ui
- Database: PostgreSQL via Neon + Prisma ORM
- Email: Resend
- Deployment: Vercel
- Validation: Zod

## Local Setup

git clone the repo
npm install
add DATABASE_URL and RESEND_API_KEY to .env
npx prisma migrate dev
npx tsx prisma/seed.ts
npm run dev

## Architecture
- src/app/api/ — REST API routes
- src/components/ — reusable UI components
- src/lib/ — Prisma client, Resend, validation schemas
- prisma/ — schema and seed data
