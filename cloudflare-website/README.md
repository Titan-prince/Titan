# Titan Website — Cloudflare static build

Static build of the Titan website (copied from the Muse Space client) for
Cloudflare Workers Static Assets. The original Space is unchanged.

- Build: `bun run build` → `dist/` (index.html + hashed assets)
- Deploy (when authorized): `bun run deploy` (wrangler, name `titan-website`)

Backend behaviour without the Muse platform:
- **Ask Titan** answers from the public Titan Knowledge Library API
  (https://titan-knowledge-library.titan-prince.workers.dev/api/search),
  in the selected VI/EN language, with a graceful no-match message.
- **Idea Builder** generates a local blueprint template (no AI inference).
- **Saved tools** (chat, ideas, research log, project board, learning
  journal, connector metrics, connection-form submissions) persist in
  browser localStorage, per device; submissions are not sent anywhere.
