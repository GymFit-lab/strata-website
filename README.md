# Strata Logistics website

A scroll-driven logistics website. Scrolling follows one shipment: yard → truck → road → ocean → sky → quote form.

No build step, no framework. It's plain HTML, CSS and JS plus one Vercel serverless function for the quote form.

```
index.html          page markup (all text lives here)
assets/styles.css   all styles
assets/main.js      scroll animation engine + drawings + form handler
api/quote.js        Vercel function: emails quote requests (via Resend)
favicon.svg
vercel.json         clean URLs, cache and security headers
```

## Deploy to Vercel

### Option A: GitHub (recommended, auto-deploys on every push)
1. Create a new GitHub repo and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Strata website"
   git branch -M main
   git remote add origin https://github.com/<your-user>/strata-website.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: **Other**. Leave Build Command and Output Directory empty. Click **Deploy**.

### Option B: Vercel CLI (no GitHub)
```bash
npm i -g vercel
vercel            # first time: log in, link the project, creates a preview URL
vercel --prod     # production deploy
```

## Make the quote form send email
The form posts to `/api/quote`. Without settings it still answers "ok" and logs each request
in Vercel → Project → Logs. To receive emails:

1. Create a free account at https://resend.com and make an API key.
2. In Vercel → Project → Settings → Environment Variables add:
   - `RESEND_API_KEY` = your key
   - `QUOTE_TO_EMAIL` = the inbox that should receive requests
   - `QUOTE_FROM_EMAIL` (optional) = e.g. `Strata Quotes <quotes@yourdomain.com>` after you verify your domain in Resend.
     Until then the test sender `onboarding@resend.dev` is used, which can only send to your own Resend account email.
3. Redeploy (Deployments → ⋯ → Redeploy).

## Run locally
```bash
npx vercel dev      # serves the site and the /api/quote function at http://localhost:3000
```
Opening `index.html` directly also works for the animation. Only the form needs `vercel dev`.

## Customise
- **Brand name and text:** search and replace `Strata` in `index.html`. The container and truck
  lettering is in `assets/main.js` (search `STRATA`).
- **Contact details:** phone, email and address appear in `index.html` (quote section and footer)
  and in the form error message in `assets/main.js`.
- **Colours:** top of `assets/styles.css` (`--paper`, `--ink`, `--blue`, `--sky`).
- **Scroll length:** `#story{height:1200vh}` in `styles.css`. A bigger value means slower scenes.
- **Scene timing:** in `assets/main.js` → `render(p)`. `p` runs 0 → 1 over the story, and each
  `seg(p, start, end)` sets when an effect plays.
- **Custom domain:** Vercel → Project → Settings → Domains.

## Next steps for a production build
- Replace the drawn SVG vehicles and ship with rendered artwork or 3D (Blender or Spline → image sequence or WebGL).
- Port the scroll engine to GSAP ScrollTrigger + Lenis if you move to Next.js. The timings in `render()` map one-to-one.
