# Katie Louise Art

Sales demo for a mural artist portfolio and print shop. Built with Next.js App Router and Tailwind. No auth, no database, no payments.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

This project is ready for Vercel. Import the repo and deploy with the default Next.js settings.

## Swap in real photos

Replace files in `public/murals` and `public/prints`. Keep the same file names:

- `mural-hero.jpg` home hero
- `mural-01.jpg` to `mural-12.jpg` portfolio
- `mural-01-before.jpg`, `mural-01-after.jpg`, `mural-01-gallery-01.jpg` and the same pattern for case studies 02 and 03
- `process-01.jpg` to `process-04.jpg`
- `about-portrait.jpg`
- `print-01.jpg` to `print-08.jpg` and matching `-detail.jpg` files

Update alt text and copy in `/data`.

## Swap the accent colour

Edit `--accent` in `app/globals.css`.

## Placeholders to confirm

Contact details, ABN, testimonials, client names, insurance, travel, consultation, materials, shipping and returns are marked as placeholders. Do not treat them as real facts.
