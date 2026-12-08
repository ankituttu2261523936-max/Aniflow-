# AniFlow Live

Premium mobile-first anime streaming experience built with React, Express, tRPC, Drizzle and the managed Webdev database.

## Local development

```bash
pnpm install
pnpm dev
```

The app listens on `PORT` (defaults to `3000`). The managed runtime injects `DATABASE_URL` when the database capability is enabled.

## Database

The schema lives in `drizzle/schema.ts`. Apply changes with:

```bash
pnpm db:push
```

The application includes fictional seed/demo content in the client so the full experience is testable before real authorized media is uploaded. Replace demo sources with platform-approved MP4/HLS and YouTube Live URLs in the server/admin integration.

## Authentication and administration

Manus OAuth is used by the starter authentication flow. Users with the `admin` role can access protected admin procedures. The demo admin screen can be opened from the homepage to preview workflows; production deployments should enforce the admin route using the existing `adminProcedure` middleware before enabling mutations.

The admin catalog screen now supports adding anime name, season number, episode number, episode name, genre, Hindi-dubbed state, poster URL, or a local poster file. Each catalog row has its own delete control, and the older seeded demo entries can be removed together. Demo catalog changes persist in browser storage so refreshes keep the current admin workspace.

## Hindi-only moderation policy

The Upload queue applies the exact publishing policy: only official/licensed Hindi-dubbed content can be approved; Hindi is the primary audio track and Hindi subtitles are supported. Romance, kissing, comedy, fantasy, adventure, action, horror, thriller, dark themes, and mature storytelling remain allowed. Pornographic, explicit sexual, sexual-nudity, adult-sexual, gratification-first, fan-made, unauthorized, and unscanned content is rejected or sent to Admin Review. The provider monitor is intentionally limited to authorized APIs/feeds; the app never scrapes or copies a provider without authorization.

## Media and downloads

Do not upload copyrighted or unauthorized media. Store private media as private object-storage keys and issue short-lived, authorized download URLs from the server. Keep API credentials in environment variables. The UI supports MP4/HLS-compatible player fields and subtitle/audio-track affordances.

## Manual-only administration

AniFlow runs in manual-management mode. The public site contains the streaming experience, while `/admin` is a private owner control room. The server requires the authenticated Manus `openId` to match the server-only `OWNER_OPEN_ID` value before any admin procedure can run. There is no public admin registration flow, and the owner identifier is never sent to the browser or committed with a value.

The six-hour discovery scheduler, automatic discovery, provider importing, and automatic upload paths are disabled. The existing discovery and licensing tables remain in the schema for compatibility and historical data, but no discovery API is exposed from the application router and no discovery timer is started. Manual catalog management, season and episode organization, poster/video selection, streaming-link controls, and the existing Hindi/licensing/moderation checks remain available to the authenticated owner.

Set `OWNER_OPEN_ID` only in the managed server environment. Do not put its value, database credentials, OAuth secrets, provider keys, or media credentials in GitHub.

## Deployment

The project is configured for the managed Webdev server/database runtime. Build with `pnpm build` and serve with `pnpm start`; the server honors `PORT` and exposes `/api/health`. The public route manifest is at `/manus-routes.json`.
