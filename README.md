# Sigilia

Compliance-first creator content for regulated brands.

## Landing page

Static site, no build step: `index.html`, `styles.css`, `main.js`, `favicon.svg`.

Run locally:

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

Deploy by pointing Vercel, Netlify or Cloudflare Pages at the repo root.

### Before launch

- The demo form is not connected. Set `FORM_ENDPOINT` in `main.js` to a form service URL.
- "Fernway" in the hero mockup is a made-up example brand.
- Log in, Security, Privacy and Contact links are placeholders (`#`).
