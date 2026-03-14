# SmartQMS

Intelligent Quality & EHS Management platform for manufacturing teams. Built for the Vibe Coding Hackathon with Next.js + Supabase.

## Features
- Document control with approvals and version data
- Non-conformance + CAPA workflows
- Audits, incidents, investigations, and risk registers
- Supplier quality, compliance calendar, training records
- Mobile inspections and KPI dashboards
- Workflow engine and notification hub

## Tech Stack
- Next.js (App Router) + TypeScript
- Supabase (Auth + Postgres)
- Tailwind CSS

## Setup
1. Copy environment variables:
   - Create `.env.local` from `.env.example`
2. Create a Supabase project and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
3. Apply the schema:
   - Run `supabase/schema.sql` in Supabase SQL editor
4. Create Storage bucket + policy:
   - Run `supabase/storage.sql` in Supabase SQL editor
5. Seed demo data:
   - `npm run seed`

Demo login:
- `demo@smartqms.io` / `DemoPass123!`

## Run
```
npm install
npm run dev
```

## Deploy
Deploy on Vercel with the same env vars as `.env.local`.
