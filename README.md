# Mr Real Estate 416 · realtor CRM prototype

One inbox for every lead: Meta lead ads, website forms, QR codes and landing pages. Built as a clickable prototype for a Toronto realtor.

## What's inside

- **Leads**: a live speed-to-lead timer on every new lead, hot lead flags, and the source and campaign on every row
- **Call queue**: a power dialer that rings through waiting leads and due follow-ups, with a call guide written from each lead's own details
- **Calls**: every call logs its outcome, length, notes and recording
- **Pipeline**: drag cards from New to Closed, with the dollar value of every stage
- **Appointments**: showed, no-show or cancelled, plus show rate and your rating
- **Reports**: cost per lead, cost per booked showing and estimated commission for every campaign. Type in your real ad spend and every number updates. It also shows how much more often fast calls book showings.
- **Sources**: leads per source and per campaign, so you know which ad, sign or flyer worked
- **Landing page** at `/#/form`: submit it in one tab and the lead lands in the CRM tab instantly

## Run it

No build step. Open `index.html` in a browser, or serve the folder with `npx serve .`

## Deploy on Vercel

Import this repo in Vercel, leave Framework Preset on **Other** with no build command, and deploy.

## Link preview

`og.jpg` (1200x630) is the WhatsApp and social preview card, and `apple-touch-icon.png` is the home screen icon. Both live in the repo root.

## Demo notes

- All data is fake and stays in the visitor's browser (localStorage). "Reset demo data" is on the Sources page.
- A few leads arrive on their own after the page opens, and "Simulate a lead" sends one any time.
- Ad spend figures are demo values. Commission is estimated from each lead's budget at 2.5%, which you can change on the Reports page.
- Phone numbers use the fictional 555-01xx range.

## Real build (phase 2)

Meta Lead Ads webhook, Supabase (Postgres and auth), Twilio Voice for browser calling and recording, Twilio SMS for the instant auto-text.
