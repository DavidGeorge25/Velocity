# Velocity

Domain: velocityugc.com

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

### The message

We've been on both sides: creators juggling accounts and getting copy-pasted feedback, and a startup
paying an agency for videos nobody could explain. The page says that up front, in plain words.

Creators just record. Coaches just coach. Our system handles everything else.
That cuts the agency bloat, so brands get more views for less.

- **Creators** only record. We edit in-house, warm up every account and scroll in the
  brand's niche daily, so creators never juggle accounts that go stale, get shadowbanned
  or reach the wrong audience.
- **The system** tracks every video and decides what each creator films next.
- **Coaches** coach 1-on-1. The system watches uploads and sends back reshoots, so coaches
  aren't copy-pasting feedback into Discord.

### The 12 variables (spec for the system)

The page promises these, so the system needs to track them per video:

- What we test (inputs): hook, format, length, posting time.
- What we measure (outputs): 3-second hold rate, average watch time, completion rate,
  drop-off second (where the retention curve breaks), CPM, shares and saves per 1,000 views,
  link clicks per 1,000 views, audience match (share of viewers in the target niche).

### Page order

Hero, Our story (creator side and startup side), Agency vs Velocity, How we work (creators, system, coaches), Our system
(12 variables + dashboard), custom quote with Get a quote and Text us.

### Copy rules

- No prices anywhere on the page. We give custom quotes that beat agency pricing; that's the hook.
- We're custom: no set volumes or turnaround times in the copy.
- Accounts: say we warm them up and keep them in the brand's niche. Never say "managed accounts",
  never mention how many accounts we run, and never imply fake engagement (no bots, no bought views).
- No client results on the page until clients have signed off on them.
- Never mention creator pay or that creators are paid less.
- We track views, CPM, retention and clicks. Never claim we guarantee conversions.
- No fake testimonials, client logos or invented stats. Wrap anything unconfirmed in
  `<span class="ph">[...]</span>` (yellow dashed box) so it can't ship by accident.
- No em dashes in copy.

### Contact

- Booking: `BOOKING_URL` in `main.js` (Calendly). Every "Get a quote" button opens it in a new tab.
- Text: 647 862 9699, linked with `sms:+16478629699` in the hero note (creators), the closing section and the footer.
  Search `index.html` for `sms:` to change it.

### Still to add

- A privacy page, if you start collecting data on the site.

### Sample data and examples

The hero demo card and the system dashboard show sample numbers, badged "Example" or "Sample data".
Replace them with real campaign numbers when you have them, or keep the badges.
The floating video tiles in the hero are CSS-drawn examples tagged "Example".
