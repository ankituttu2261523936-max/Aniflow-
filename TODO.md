# AniFlow Live delivery checklist

## Premium streaming homepage
- The site opens directly into a premium animated intro/loading screen and immediately transitions into the main anime homepage.
- The homepage contains a featured anime hero banner, LIVE NOW, Trending Anime, Latest Hindi Dubbed Anime, Recently Uploaded Episodes, Popular Anime, Upcoming Episodes, and Continue Watching.
- The visual system feels like a modern anime streaming platform, not a voice acting website or generic business website.
- The experience is mobile-first, touch-friendly, and uses skeleton loading, empty states, and error-safe UI patterns.

## Live section
- A dedicated Live route includes a LIVE NOW indicator, player surface, stream title, stream description, and scheduled live events.
- Live controls distinguish confirmed live state from scheduled state and provide a clear admin-controlled stream field in the dashboard.
- YouTube Live embed URLs are accepted as an admin data field when authorized by the operator.

## Admin dashboard
- The admin dashboard is focused on anime uploads, season management, episode management, Hindi dubbed content, video streaming, authorized downloads, live stream management, homepage banners, trending anime, and upcoming episode scheduling.
- Admin screens are operable on Android-sized viewports and provide visible success/error feedback.
- Analytics show total anime, seasons, episodes, registered users, video views, downloads, and live viewers (demo values until real events are recorded).

## Data and security foundation
- Anime, seasons, episodes, banners, and live stream settings have Drizzle schema entities and server procedures.
- Manus OAuth remains the authentication provider and admin procedures require the starter admin role.
- Media is treated as authorized-only; the demo catalog is fictional and labeled as such.
- API keys and private credentials are read from environment variables rather than frontend source.

## Playback and discovery
- Watch pages provide a functional HTML5 video player surface with subtitles/audio/fullscreen/progress affordances for authorized MP4/HLS sources.
- Search, genre filters, pagination-friendly rails, episode ordering, and continue-watching progress are represented in the UI.

## Deployment hygiene
- A route manifest is served at `/manus-routes.json` and stays synchronized with source routes.
- SEO title/description, social metadata, sitemap, and robots files are included.
- README includes install, environment, database, and deployment notes.

## Hindi-only AI auto-upload policy

- Only publish anime and episodes with an available Hindi audio dub; Hindi is the primary/default audio track and Hindi subtitles are supported where available.
- Romance, love stories, normal romantic scenes, kissing, comedy, fantasy, adventure, action, horror, thriller, dark themes, and mature storytelling are allowed unless they contain prohibited sexual content.
- Reject pornographic content, explicit sexual content, sexual nudity, adult-oriented sexual anime, episodes primarily made for sexual gratification, fan-made content, and content without confirmed authorization for distribution.
- Before publishing, scan video frames and thumbnails, check metadata and available content ratings, and use AI moderation. Explicit sexual content is rejected; uncertain or incomplete scans go to Admin Review; unscanned content is never automatically published.
- Monitor only authorized/licensed providers with an API or feed, create deduplicated queue entries for new Hindi dubs, run moderation, and publish only after authorization and moderation pass. Do not scrape or copy providers without an authorized API/feed.
- Admin filters include Hindi Dubbed Only, Romance Allowed, Dark Anime Allowed, Explicit Sexual Content Blocked, Needs Admin Review, and Newly Available Hindi Dubs.

## Persistent discovery-agent framework

- Durable Drizzle models cover authorized provider sources, discovered anime and episodes, collection completeness, license verification, Hindi-audio verification, moderation records, media import jobs, agent settings, and scan logs.
- The protected AI Agent admin section provides real Run Scan Now, Pause Agent, and Resume Agent actions plus persistent last-scan status and safe configured-source counts.
- A server-side six-hour scheduler is registered independently of the browser, prevents overlapping in-process scans, records skipped/error reports, and never scrapes or fabricates discovery when no authorized API/feed adapter is configured.
- Provider-specific discovery, licensing evidence, Hindi metadata verification, and authorized media import remain blocked until the operator supplies an authorized distributor API/feed and credentials; no unverified content is published.
