# Coatline Painting Co.

React + Vite marketing site for Coatline Painting Co. — built as a sibling
project to Rooted Landscapes and mykreativekraft.com (same stack, same
GitHub → Cloudflare deployment pattern).

## Brand

- **Name:** Coatline Painting Co.
- **Logo:** `/public/logo.svg` — a single brushstroke forming a "C" inside a
  crest, with a paint-drip accent dot. Also used as the favicon.
- **Colors:** Canvas `#F3EEE4`, Ink `#20221F`, Teal `#2F6E63`, Rust `#B5502F`,
  Tape `#D8CFBB`
- **Fonts:** Big Shoulders Display (headlines, stencil/industrial feel),
  Inter (body), JetBrains Mono (labels/eyebrows)
- **Signature element:** the "paint swatch strip" — service categories shown
  as paint sample chips, echoed throughout the site (Home, Services)

## Pages

Home, Services, Gallery, About, Contact — same structure as the Rooted
Landscapes build (React Router, shared Navbar/Footer, dark process band,
testimonial band, CTA band).

## What's placeholder right now

Every photo and the hero video are dashed placeholder frames labeled with
what should go there. Send over:
- A hero video or before/after reel (used at 4:5 ratio in the Home hero)
- Gallery photos, ideally tagged by category (Interior / Exterior /
  Cabinets / Commercial) — drop them into `src/pages/Gallery.jsx`'s `PHOTOS`
  array and `src/pages/Home.jsx`'s preview grid
- A team or job-site photo for the About page

## Still needs wiring before going live

- **Contact form** (`src/pages/Contact.jsx`) is UI-only — it shows a success
  message on submit but doesn't send anywhere yet. Wire it to Formspree or a
  Cloudflare Pages Function, same as the open item on mykreativekraft.com.
- Real phone number, email, and service area (currently placeholder values
  in `Navbar.jsx`, `Footer.jsx`, and `Contact.jsx`).

## Local development

```
npm install
npm run dev
```

## Deploy — GitHub + Cloudflare (same pattern as your other projects)

1. Create a new repo, e.g. `Kareemprojects/coatline-painting`
2. Upload everything in this folder **except** `node_modules` and `dist`
   (select all files/folders at this level, not the parent folder itself,
   so `package.json` lands at the repo root)
3. In Cloudflare, connect the GitHub repo under Workers & Pages
4. Build command: `npm run build`
5. Deploy command: `npx wrangler deploy`
6. Once it's live, attach your domain as a Custom Domain on the Worker

`wrangler.jsonc` is already set up with `not_found_handling:
single-page-application` so React Router's client-side routes (like
`/services` or `/gallery`) work correctly on refresh — same fix used on
mykreativekraft.com.
