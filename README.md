# Shop website template

Astro + Tailwind site for a small shop or supermarket. Products, offers and
settings come from one Google Sheet. Orders are sent by WhatsApp.

## Setting up a new client

1. Create a new repo from this template and run `npm install`.
2. Edit `src/config/site.ts`: name, tagline, url, colours, contact details,
   categories, about text, delivery areas.
3. Add the client's photos to `public/images/` and point the config at them.
   Run `node scripts/optimize-images.mjs public/images` to shrink them.
4. Copy the master Google Sheet (tabs: Items, Offers, Settings), fill it in,
   publish each tab as CSV, and paste the three links into
   `src/config/sheet.json`.
5. Run `npm run fetch:data`, then `npm run dev` and check every page.
6. Run `npm run check` to find any leftover demo content.
7. Run `npm run build`, push, and deploy.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Download sheet data, start the dev server |
| `npm run fetch:data` | Re-download the sheet data only |
| `npm run build` | Download sheet data (fails if it cannot) and build |
| `npm run images` | Shrink photos in public/demo and public/images |
| `npm run og` | Make the 1200x630 share image from the hero photo |
| `npm run check` | List placeholder content still in the config |

## Notes

- Sheet changes go live after a rebuild.
- A production build stops if the sheet cannot be loaded, so the previous
  live site stays up instead of showing demo data.
- Demo photos in `public/demo` are for demos only.