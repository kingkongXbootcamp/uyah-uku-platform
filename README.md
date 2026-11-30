# UYAH-UKU — Code, Community & The Sea

A responsive Next.js starter for a digital cultural heritage and coastal knowledge platform.

## Requirements
- Node.js 20.9+
- npm
- Optional: Supabase project

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

The site runs without Supabase for the public-facing demo. To connect Supabase, add your project URL and anon key to `.env.local`, then run the SQL in `supabase/schema.sql` in the Supabase SQL editor.

## Main routes
- `/` Home
- `/about`
- `/salt-makers`
- `/salt-atlas`
- `/stories`
- `/knowledge`
- `/ocean-journal`
- `/voices`
- `/preservation-lab`
- `/future-generations`
- `/support`
- `/contact`

## Important before publishing
This starter contains sample editorial content, not verified ethnographic research. Replace sample text and imagery with community-approved documentation. Obtain informed, purpose-specific consent before publishing identifiable people, interviews, recordings, locations, or traditional knowledge. Keep sensitive records private and enforce Row Level Security before accepting real submissions.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- Supabase-ready schema
- Lucide icons
