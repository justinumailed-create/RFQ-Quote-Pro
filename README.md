# Atelier — Custom Cabinet RFQ

Premium frontend prototype for an RFQ platform connecting homeowners, designers, and millwork shops.

## Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- shadcn/ui
- Framer Motion
- Lucide Icons

**No backend** — all data is mocked from local JSON in `src/data/`.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/request-quote` | Multi-step RFQ wizard |
| `/dashboard` | Customer dashboard |
| `/dashboard/projects` | Customer projects |
| `/dashboard/quotes` | Customer quotes |
| `/vendor` | Vendor dashboard |
| `/vendor/opportunities` | Matched RFQs |
| `/vendor/quotes` | Vendor submissions |
| `/admin` | Admin platform overview |
| `/admin/rfqs` | All RFQs |
| `/admin/vendors` | Vendor management |
| `/admin/customers` | Customer directory |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Mock data

Unified dataset in `src/data/` (regenerate anytime):

```bash
npm run generate:mock
```

| Entity | Count |
|--------|------:|
| Vendors | 25 |
| Homeowners | 20 |
| RFQs | 100 |
| Quotes | 200 |

Avatars use [DiceBear](https://dicebear.com) placeholders. Inspiration images use Picsum. Customer, vendor, admin, and compare views all derive from this same JSON.
