# Sigilia

The UGC marketplace that handles it all: vetted creators, scripts, editing and posting.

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
- Mockups use generic copy only: no brand, person or handle names.
- Video-wall and hero clip photos are stock images hotlinked from Unsplash (free Unsplash License). Replace them with real creator clips, with permission, once you have them.
- Log in, Security, Privacy and Contact links are placeholders (`#`).
