# The Stillhouse — Spa & Wellness

A fictional spa and wellness landing page, designed by Compass Digital as a portfolio concept. **It is not a real business.** Treatments, durations, rituals and therapist profiles are illustrative, and no prices, availability, reviews or contact details are invented.

## What is on the page

Hero, philosophy, a collection of 14 treatments with a detail view, a signature experience, an 8-step appointment request, four concept rituals, three concept therapist profiles, an interior gallery with a lightbox, wellness notes, an FAQ and a final call to action.

The appointment request collects a treatment, experience type, therapist preference, preferred date (custom calendar), preferred time of day and the guest's details. It then prepares a message the guest can send by WhatsApp or email, or copy. **Nothing is sent to a server and nothing is confirmed:** every date and time is a preference that the spa would confirm by replying.

## Make it real: CONFIG

Open `script.js` and fill in the `CONFIG` object at the top:

| Key | What it does |
|---|---|
| `studioName` | Name used in the request message and email subject |
| `whatsappNumber` | International format, digits only (e.g. `447700900123`). Turns on the WhatsApp button |
| `whatsappDisplay` | Number as shown in the footer |
| `contactEmail` | Turns on the email button and shows in the footer |
| `address`, `hours` | Shown in the footer |
| `instagram`, `facebook` | Shown in the footer |
| `prices` | Optional, by treatment id, e.g. `{ 'relaxation-massage': '£95' }` |

While a value is empty the page shows a clear placeholder, and the WhatsApp and email buttons explain that they are not connected instead of failing silently. Copying the summary always works.

Treatment texts live in `TREATMENTS` in the same file.

## Structure

```
index.html     page markup and SVG sprite
style.css      all styles (no framework)
script.js      CONFIG, treatments, booking flow, dialogs, motion
assets/        favicon, social image, assets/img/*.webp photography
CREDITS.md     photo, font and code credits with licences
```

No build step, framework or package install. GSAP and ScrollTrigger load from a CDN for gentle reveals and parallax. The page works without them, and motion is switched off for visitors who prefer reduced motion.

## Run locally

Serve the folder with any static server, for example:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

It is a static site. On Vercel, deploy the folder as is (framework preset "Other", no build command, output directory `.`).

## Credits

All photography is from Unsplash under the Unsplash License. See [CREDITS.md](CREDITS.md) for every image, photographer and source link.
