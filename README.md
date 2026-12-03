# ELORA Studio website

Vite + React + React Router. Contact form runs on a Vercel function (`api/contact.js`) that sends mail with Resend.

## Run it
```bash
npm install
npm run dev          # site only (the contact form needs the API, see below)
npm run build        # production build in dist/
```
To test the form locally, run `npx vercel dev` instead of `npm run dev` (it serves `/api/contact` too).

## Pages
`/` Home (banner, intro, vision, why, FAQ) · `/services` and `/services/<slug>` · `/solutions` and `/solutions/<slug>` · `/work` and `/work/<slug>` (with that project's client feedback) · `/about` (vision and `#team`) · `/contact` (form, map, FAQ)

## Edit content (no code needed)
- `src/content.js` : WORKS, SERVICES, SOLUTIONS
- `src/data/feedback.js` : client quotes, shown only on their project's page. `npm run build` warns about a quote whose project matches no slug.
- `src/data/faq.js` · `src/data/why.js` · `src/data/team.js` (team photos go in `public/images/team/` or `public/team/`)
- `src/site.js` : email, WhatsApp, LinkedIn, GitHub, availability badge, location, vision text. Leave a link as `""` to hide it.
- `src/theme.jsx` : the accent colour and icon of each service and solution.
- `public/` : images, icons, manifest. Work images live in `public/projects/<name>/`.

## Deploy on Vercel
1. Push to GitHub and import the repo in Vercel (framework: Vite, defaults are fine).
2. Add environment variables (see `.env.example`): `RESEND_API_KEY`, `MAIL_TO`, and `MAIL_FROM` once you verify a domain in Resend.
3. Replace `YOUR-DOMAIN` in the `og:image` tag in `index.html` with your real domain.
4. Open `/api/contact` in the browser after deploying. It reports whether mail is configured.

Until a domain is verified, Resend's test sender only delivers to the email you signed up with, so set `MAIL_TO` to that address.

## Notes
- `public/sw.js` gives offline support. The build stamps a fresh id into it (see `vite.config.js`).
- Budget ranges in the form are in `src/components.jsx` (`BUDGETS`).
