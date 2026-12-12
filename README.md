# The Future Stack

Website for **The Future Stack**, a tech studio in Guwahati, Assam that helps businesses upgrade with AI and technology: attendance, HR and payroll, CRM, ERP, Tally integration, billing and GST, automation and websites.

Built with **Next.js (App Router) + React + TypeScript + Tailwind CSS v4 + Motion**, exported as a static site and deployed to GitHub Pages on every push to `main`.

Live: https://iamhimanshu108.github.io/thefuturestack/

## Run it on your computer

```bash
npm install
npm run dev        # open http://localhost:3000
npm run build      # static site in ./out
```

## Where to edit

| What | File |
| --- | --- |
| Projects (cards + each project page: status, demo/live/video links, features, pricing, requirements) | `data/projects.ts` |
| Project illustrations | `data/art.ts` |
| Solutions, before/after cards, 3 steps, business types | `data/solutions.ts` |
| Testimonials (currently sample quotes) | `data/testimonials.ts` |
| WhatsApp number, email, site URL | `lib/site.ts` |
| Hero slides (photos + headlines) | `components/Hero.tsx` |
| Colours and fonts | `app/globals.css` (`@theme`) |
| Photos, logo, favicons | `public/img`, `public/logo` |

Adding a project to `data/projects.ts` creates its page at `/projects/<slug>/` automatically.

## Structure

```
app/
  layout.tsx              nav, footer, WhatsApp button, SEO
  page.tsx                home: hero, solutions, projects, testimonials, contact
  projects/[slug]/page.tsx one static page per project
components/               one file per section
data/                     all the content
lib/site.ts               contact details and helpers
```

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.
In the repo's **Settings → Pages**, "Source" must be **GitHub Actions**.

Moving to your own domain later: set `NEXT_PUBLIC_BASE_PATH` to `""` in the workflow and `url` in `lib/site.ts`.
