# The Future Stack

Website for **The Future Stack**, a tech studio in Guwahati, Assam that helps businesses upgrade with AI and technology: attendance, HR and payroll, CRM, ERP, Tally integration, billing and GST, automation and websites.

Built with **Next.js (App Router) + React + TypeScript + Tailwind CSS v4 + Motion**, deployed on Vercel. Every push to `main` goes live automatically.

## Run it on your computer

```bash
npm install
npm run dev        # open http://localhost:3000
npm run build      # production build
```

## Where to edit

| What | File |
| --- | --- |
| Projects (cards + each project page: status, demo/live/video links, before/after changes, features, pricing, requirements) | `data/projects.ts` |
| Project illustrations | `data/art.ts` |
| Solutions, 3 steps, business types | `data/solutions.ts` |
| Blog address (a separate site; `/blog` redirects to it) | `lib/site.ts` (`blog`) |
| Search title and description, structured data | `lib/site.ts`, `lib/seo.ts` |
| Testimonials (currently sample quotes) | `data/testimonials.ts` |
| WhatsApp number, email, site URL, contact form key (`web3formsKey`) | `lib/site.ts` |
| Optional Google Sheet + email backend (not wired in) | `google-apps-script/Code.gs` |
| Hero slides (photos + headlines) | `components/Hero.tsx` |
| Colours and fonts | `app/globals.css` (`@theme`) |
| Photos, logo | `public/img`, `public/logo` |
| Favicon and share image | `public/favicon.ico`, `public/icon-*.png`, `public/og.png` |

Adding a project to `data/projects.ts` creates its page at `/projects/<slug>` automatically.

## Structure

```
app/
  layout.tsx              nav, footer, WhatsApp button, SEO
  page.tsx                single page: hero, solutions, projects, testimonials, contact
  projects/[slug]/page.tsx one static page per project
components/               one file per section
data/                     all the content
lib/site.ts               contact details and helpers
```

## Deploy (Vercel)

1. Go to https://vercel.com/new and sign in with GitHub.
2. Import `iamhimanshu108/thefuturestack`. Vercel detects Next.js; keep the defaults and click **Deploy**.
3. Every push to `main` redeploys. Add your own domain under Project → Settings → Domains.
