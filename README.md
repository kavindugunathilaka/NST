# NS Travel & Tourism website

Vehicle rental and travel site for NS Travel & Tourism (NS Holdings), Sri Lanka. Next.js 16 (App Router, Cache Components), TypeScript, Tailwind 4, Vitest.

## Run

```bash
npm install
cp .env.example .env.local   # set the real WhatsApp number
npm run dev
```

Checks (same as CI): `npm run lint && npm run typecheck && npm test && npm run build`.

## What's in it

| Route | Purpose |
| --- | --- |
| `/` | Hero, quick booking bar (builds a WhatsApp message with a price estimate), fleet, services, tours, partner sign-ups, rules, FAQ |
| `/fleet`, `/fleet/[category]` | Full fleet with daily rates, one SEO page per vehicle type |
| `/tours`, `/tours/[slug]` | Priced tour packages (TouristTrip schema) |
| `/rent-a-car/[district]` | Local landing pages, e.g. "rent a car Gampaha" |
| `/list-your-vehicle` | Vehicle owner registration |
| `/driver-connect` | Driver recruitment (side income, commission) |
| `/faq` | FAQ with FAQPage schema for AEO/GEO |
| `/sitemap.xml`, `/robots.txt` | Generated from content data |

All content lives in `src/lib/data.ts`. Booking logic (days, rates, WhatsApp messages) is in `src/lib/booking.ts` with unit tests in `src/lib/__tests__/`.

## Before launch

- **Sample data:** vehicle models, rates, tours, rental terms and the WhatsApp number are placeholders. Replace them in `src/lib/data.ts` and `.env.local`.
- Forms currently hand off to WhatsApp. When owner/driver registrations need storing, point `SignupForm` at a Go API (`POST /api/owners`, `POST /api/drivers`).
- Add a Sinhala version (`/si`) if needed, and real vehicle photos.
