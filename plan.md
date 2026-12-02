# AniFlow Live — implementation plan

## Product direction
AniFlow is a mobile-first, premium anime streaming lounge. The product opens directly into a cinematic streaming homepage, not a voice studio. It uses fictional/demo catalog content so the visual system can be tested without copyrighted media.

## Design

### Style options considered
- **Cinematic streaming lounge** — 0.04
- **Retro broadcast terminal** — 0.03
- **Pastel manga library** — 0.02

### Chosen direction: Cinematic streaming lounge
- **Design movement:** premium dark streaming UI with Japanese editorial pacing, oversized art, and restrained neon light.
- **Core principles:** art leads hierarchy; dense rails keep discovery fast; purple is used as a signature signal rather than a full-page wash; every action is touch-sized.
- **Color philosophy:** near-black ink backgrounds create a theatre-like frame, warm apricot hero light brings humanity to the scene, and electric lilac marks live/interactive moments.
- **Layout paradigm:** asymmetrical hero with text-safe left negative space; horizontal content rails with clipped overflow; bottom navigation on mobile and a narrow side rail on admin screens.
- **Signature elements:** live pulse ring, tiny episode chips, and frosted black glass surfaces with lilac edge glow.
- **Interaction philosophy:** browsing should feel like channel surfing—fast, obvious, and reversible. Cards reveal episode context on hover/tap; live states are explicit.
- **Animation:** 900ms intro with logo bloom, 240ms hover lifts, soft skeleton shimmer, and no distracting looping motion behind text.
- **Typography system:** Plus Jakarta Sans for interface/body, Space Grotesk for metadata, strong condensed uppercase labels for streaming states.
- **Brand essence:** AniFlow is the warm, curated home for late-night anime discovery. Personality: cinematic, playful, assured.
- **Brand voice:** headlines are short and atmospheric; CTAs are direct. Example lines: “The night is live.” / “Pick up where the story left you.”
- **Wordmark & logo:** the “A” is drawn as a triangular play glyph with a lilac trailing stroke, paired with a compact all-caps wordmark.
- **Signature brand color:** electric lilac `#b78cff`.

## Implementation approach

- React + Vite + Express + tRPC starter, backed by managed MySQL/Drizzle for persistent catalog records.
- Fictional demo data is surfaced through a stable catalog layer so the homepage remains useful before real authorized media is uploaded.
- Add database tables for anime, seasons, episodes, banners, live streams, and analytics events; retain the starter users table and Manus OAuth admin gate.
- Add public routes for home, live, browse, watch, and admin. The admin interface uses a mobile-friendly side rail and clear “demo data” status.
- Use a generated hero asset from managed storage plus CSS poster treatments for demo cards. No copyrighted anime artwork is used.
- Keep video sources authorized-only; demo playback uses a public sample MP4/HLS-compatible source and clearly labels the media as fictional demo content.

## Project structure

- `client/src/pages/` — route-level screens: Home, Live, Browse, Watch, Admin.
- `client/src/components/` — reusable streaming cards, navigation, shell, and admin widgets.
- `client/src/index.css` — design tokens, responsive layout, animation primitives.
- `server/routers.ts` — catalog, analytics, and admin procedures.
- `server/db.ts` — database connection plus catalog queries and seeds.
- `drizzle/schema.ts` — durable anime streaming entities.
- `public/manus-routes.json` — complete route manifest for the deployed app.

## Delivery scope

This pass delivers the functioning premium frontend, route navigation, demo-mode catalog/live/watch/admin interactions, and a real database-backed server foundation. Authorized file uploads, Supabase-specific PostgreSQL connectivity, and production media CDN credentials remain deployment integrations because this project runtime provides managed MySQL and Manus storage rather than a Supabase project.

## Content safety and auto-upload policy

The upload flow treats Hindi audio and official authorization as hard gates. Romance, kissing, comedy, fantasy, adventure, action, horror, thriller, dark themes, and mature storytelling remain allowed; the moderation gate rejects pornographic, explicit sexual, sexual-nudity, adult-sexual, gratification-first, fan-made, unauthorized, and unscanned content. The queue stores provider, Hindi-dub, authorization, scan, and moderation state, exposes the six requested admin filters, and keeps uncertain items in Admin Review. Provider monitoring is intentionally restricted to licensed APIs/feeds; no scraping fallback is permitted.
