# Sigilia

UGC that actually gets views, without the agency bloat. We script, film, edit and post
high-volume UGC for consumer apps.

## Landing page

Static site, no build step: `index.html`, `styles.css`, `main.js`, `favicon.svg`.
No images are loaded from third parties; the only external request is Google Fonts.

Run locally:

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

Deploy by pointing Vercel, Netlify or Cloudflare Pages at the repo root.

### Page order

Hero, Why we're different (4 pillars), The problem with agencies, How it works,
example video wall, Reporting, Pricing (2-week pilot, then monthly retainer), Proof, Book a call.

### Copy rules

- Keep posting simple: "we post". Don't describe the accounts videos go out on, and never imply fake engagement.
- No client results on the page until clients have signed off on them.
- Never mention creator pay or that creators are paid less.
- We track views, CPM, retention and clicks. Never claim we guarantee conversions.
- No fake testimonials, client logos or invented stats. Wrap anything unconfirmed in
  `<span class="ph">[...]</span>` (yellow dashed box) so it can't ship by accident.
- No em dashes in copy.

### Numbers on the page (first pass, change freely)

These are offer terms, not track-record claims. Keep them consistent with each other:

- Pilot: $1,500 fixed, 2 weeks, 30 videos, 100,000 view minimum. Miss it and we keep posting for free until it's hit.
- Retainer: $2,500 a month, 60 videos a month, month to month, cancel anytime.
- 15 videos a week per brand (30 in the 2-week pilot, 60 a month on retainer).
- 7 days from brief to first post (numbers band and the Problem section).
- Dashboard refreshed daily.

### Contact

- Booking: `BOOKING_URL` in `main.js` (Calendly). Every "Book a pilot" and "Book a call" button opens it in a new tab.
- Text: 647 862 9699, linked with `sms:+16478629699` in the hero note (creators), the final section and the footer.
  Search `index.html` for `sms:` to change it.

### Still to add

- Proof describes what the pilot readout contains. Swap in real client results once you have permission.
- A privacy page, if you start collecting data on the site. The footer link was removed because there was no page.

### Sample data and examples

The hero demo card and the Reporting dashboard show sample numbers, badged "Example" or "Sample data".
Replace them with real campaign numbers when you have them, or keep the badges.
The video tiles are CSS-drawn examples tagged "Example", and the wall says they are not client work.
Swap in real clips (with permission) once you have them.
