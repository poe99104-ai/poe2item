# Wraeclast — PoE2 Item Intelligence

A full-stack product foundation for Path of Exile 2 item analysis, build-meta intelligence, price estimation, and community item listings.

## Chosen architecture

- **Web:** Next.js App Router + React + TypeScript
- **Styling:** Tailwind CSS v4 with custom design tokens and CSS
- **Database:** PostgreSQL, managed through Supabase or another managed PostgreSQL provider
- **ORM:** Prisma
- **Analysis engine:** TypeScript for request orchestration; a separate Python worker/service can be introduced for heavier parsing, data science, and price modeling
- **Hosting target:** Vercel for the web app; Supabase for PostgreSQL/storage/auth; a separate worker host when background processing is introduced

This is a modular-monolith-first approach: fewer moving parts while the product is young, with clear seams to split workers/services as traffic and processing needs grow.

## Local setup

1. Install Node.js 22 LTS and PostgreSQL access.
2. Copy `.env.example` to `.env` and fill in database connection values.
3. Run `npm install`.
4. Run `npx prisma generate`.
5. Run `npx prisma migrate dev --name initial` after configuring the database.
6. Run `npm run dev` and open `http://localhost:3000`.

## Current status

The current homepage is a responsive visual foundation only. The disabled analyzer control is intentionally not presented as functional. No live Trade2 integration, item parser, price engine, authentication, or community posting is wired yet.

## Important product constraints

- Trade2 is a public website, but its internal endpoints must not be treated as a guaranteed, documented, unrestricted API. Integrations require a compliant source strategy, rate limits, caching, and fallbacks.
- Listing prices, community suggestions, model estimates, and confirmed completed trades must be stored and displayed as different evidence types.
- Every meta and price result must carry game-version and observation-time context.
- User-generated content requires moderation, reporting, anti-spam, and abuse controls before public launch.
- Never claim an item was sold at a price unless there is a reliable confirmation source.

## Next implementation milestones

1. Validate canonical PoE2 item data and modifier identifiers by game version.
2. Implement robust pasted-item parsing with raw-text preservation and editable parsed modifiers.
3. Add deterministic scoring contracts and transparent explanations before training or tuning any predictive model.
4. Build market evidence ingestion with provider-specific adapters, caching, and source attribution.
5. Add public listings, price suggestions, moderation, and translation pipeline.
6. Add authentication and owner/admin controls before opening public posting to everyone.
