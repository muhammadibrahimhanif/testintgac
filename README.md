# IDN Academy — Leader Dashboard

Personal dashboard for the Ketua's leadership period (19 Desember 2026 – 2 Januari 2027). Tracks piket
(duty roster), ibadah (prayer/study attendance), and a daily checklist, and generates
WhatsApp-ready text for all of them. No login, no backend — everything lives in your
browser's localStorage.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. On your phone, the layout maxes out at a phone-width
column even on a desktop browser, so it's fine to preview on a laptop.

## Deploy

Push this folder to a GitHub repo and import it in Vercel (or run `vercel deploy`
from the CLI) — no environment variables or build settings needed, it's a stock
Next.js app.

## Where things live

- `lib/constants.ts` — members, duty areas + capacities, prayer categories,
  checklist items, and the leadership period dates. Edit this file directly if
  you need to change duty areas/capacities or add a prayer category (member
  *names* are editable from the app itself, via the gear icon).
- `lib/duty-generator.ts` — the roster algorithm. Balances area assignments
  fairly across the whole period and avoids repeating someone's area from the
  day before, with a bounded retry loop rather than a single fixed-order pass
  (a genuinely conflict-free assignment always exists here, but a naive
  single-pass greedy can still miss it).
- `lib/whatsapp-format.ts` — the exact text generators for both WhatsApp
  formats. If the required format ever changes, this is the only file that
  needs editing.
- `lib/date-utils.ts` — all date math, anchored to UTC noon internally so
  timezone/DST can't shift a calendar date by a day.

## Notes

- Data is per-browser. If you switch phones or clear site data, duty/ibadah/
  checklist history won't carry over (member name edits included) — there's
  no server, by design.
- Unrecorded ibadah entries are written as ❌ in the generated recap text
  (WhatsApp readers only know the 5 documented symbols), but the app warns
  you first if the selected range has anything unrecorded.
- `npm audit` flags a moderate-severity advisory in a PostCSS version bundled
  *inside* `next`'s own dependencies — it's a build-tool-only issue with no
  relevance to this app, and the suggested automatic fix would downgrade
  Next.js by several major versions, so it's left alone.
