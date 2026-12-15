# Master Padel League website

One-page static site for the Master Padel League tournament. Built with [Astro](https://astro.build) by Daydream.

## Editing content

**Everything** (text, dates, prizes, sponsors, photos, FAQ, contact) is in `src/content/site.js`.

- Photos: put files in `public/images/` and set the path, e.g. `image: '/images/hero.jpg'`.
- Countdown: set `eventDate` (e.g. `'2027-03-14T09:00:00+04:00'`) and it appears in the hero.
- Registration: the form is a **placeholder and sends nothing**. Set `register.externalUrl` to link out instead, or wire up a real submit in `src/pages/index.astro`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
```

## Deploy (GitHub Pages)

Every push to `main` builds the site and publishes it (`.github/workflows/deploy.yml`).
The domain is registered on Hostinger; its DNS points to GitHub Pages
(four A records for `@`, a CNAME for `www`). `public/CNAME` holds the custom domain.

```bash
npm run build    # the same build locally, into dist/
```

## Open questions (waiting on client)

- Registration method (on-site form → email / Zoho / Sheet, or external link)
- English only or Arabic too
- Logo and brand colours
- Dates, venue, format, prizes, sponsors, photos
