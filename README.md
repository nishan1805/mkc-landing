# MKC landing page

Landing page for Major Kalshi Classes’ NDA Foundation After Class 8 programme. Built with Next.js (App Router), React and TypeScript.

Routes live in `app/`, shared UI in `components/`, site copy and form allowlists in `lib/`, and images in `public/assets/`. Styles are in `app/globals.css`.

## Setup

You’ll need Node.js 20.9 or later.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Then open http://localhost:3000. Before a release, run `npm run lint` and `npm run build`. Serve the production build with `npm start`.

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need. Public (`NEXT_PUBLIC_*`) values are baked in at build time, so set them before `npm run build`.

| Variable | Notes |
| --- | --- |
| `LEAD_WEBHOOK_URL` | Server only. If set, `POST /api/lead` forwards the enquiry as JSON to this URL (8s timeout). A non-2xx response or a failed request returns 502 and the visitor stays on the form. If it isn’t set, the enquiry is accepted without being stored. |
| `NEXT_PUBLIC_GA_ID` | Optional GA4 measurement ID, e.g. `G-XXXXXXXXXX`. |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Optional Google Ads tag ID, e.g. `AW-123456789`. |
| `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_SEND_TO` | Full Ads conversion label, e.g. `AW-123456789/AbCdEf`. Both Ads variables are required for the conversion event. |

The Google tag script loads if either `NEXT_PUBLIC_GA_ID` or `NEXT_PUBLIC_GOOGLE_ADS_ID` is set. After a successful form submit, `/thank-you` fires `generate_lead` (GA4) and the Ads conversion event once per browser session.

## Enquiry API

The contact form posts JSON to `POST /api/lead`. Validation is in `lib/lead.ts` (`parseLead`). A valid payload looks like:

```json
{
  "name": "Parent name",
  "mobile": "9876543210",
  "currentClass": "Class 9",
  "course": "Classes 9–11 · 3 years",
  "consent": true
}
```

Allowed values:

- `name` — required, trimmed, max 150 characters
- `mobile` — 10 digits, must match `[6-9][0-9]{9}`
- `currentClass` — `Class 8`, `Class 8 completed`, `Class 9`, `Class 10`, `Other class`
- `course` — `Classes 9 & 10 · 2 years`, `Class 10 · 1 year`, `Classes 9–11 · 3 years`, `Classes 9–12 · 4 years`, `Not sure — need guidance`
- `consent` — must be `true`

A valid request returns `{ "ok": true }` and the client navigates to `/thank-you`. Invalid input returns 400. Point `LEAD_WEBHOOK_URL` at your backend (or CRM) to persist leads; the webhook body is the same JSON object.

## Links still pointing at `#`

Most links are already live (official site, hostel blog, socials, campus/form, course “Get Details”). These two in `lib/content.ts` are still placeholders and should be replaced with the real destinations:

- `links.results` — used by the YouTube badge on each Our Results card
- `links.reviews` — used by the video badge on each Parents & students card
