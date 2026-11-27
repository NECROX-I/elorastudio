# ELORA Studio

Mobile-first site and installable app for ELORA Studio: React 18 + Vite, deployed on Vercel. Only dependencies: `react` and `react-dom`.

```bash
npm install
npm run dev       # live preview, usually http://localhost:5173
npm run build     # production build + prerendered pages + service worker version stamp
npm run preview   # serve the built site (test install and offline here)
```

- Content and settings you edit by hand: `src/data/*`, `src/config/site.js`. See **MANAGING.md**.
- The contact form posts to `api/contact.js` (Vercel function, sends email through Resend). Environment variables: `RESEND_API_KEY` (required), `CONTACT_TO`, `CONTACT_FROM` (optional).
- To try the installable app locally: `npm run build && npm run preview`, then Chrome DevTools, Application tab (Manifest, Service Workers). The service worker only runs on `https` or `localhost`, and only in the production build.
# elorastudio
