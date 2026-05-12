# Anastasis — Candidate Portfolio

Shareable client-facing dashboard for reviewing pre-vetted operator candidates.
Static site, zero-config Vercel deployment.

## What's included

- **7 candidates** synthesized from the uploaded CVs:
  - Itzel Arellano (Senior PM, 750+ units) — fit 96
  - Jorge Aguilar (PM, Yardi/AppFolio/Buildium trifecta) — fit 92
  - Paula Osorno (Ops Manager, STR + construction) — fit 89
  - Mauricio Nolasco (Maintenance Coord, native English) — fit 88
  - Marcos Arroyo (Bookkeeper, SD property portfolio) — fit 87
  - Ana Avelar (Leasing pipeline, Fair Housing cert.) — fit 84
  - Felipe Arias (Junior assist PM, Fresno CA) — fit 79

- **Features**
  - Filter by track (leasing, maintenance, accounting, senior)
  - Sort by fit / experience / name
  - Click any card → full profile modal with experience history
  - Star to shortlist (persists in browser via localStorage)
  - "Send shortlist" button → composes pre-filled email to didiero@anapro.co
  - Fully responsive (mobile-friendly)

- **Design**: matches the Anastasis brand site exactly
  - Ink-navy + cream + champagne-gold palette
  - Instrument Serif (display) · Geist (UI) · JetBrains Mono (data)
  - Same grid hero, operator-card aesthetic, micro-typography

## Deploy to Vercel

### Option A — drag-and-drop (fastest)
1. Go to https://vercel.com/new
2. Drag this entire folder into the upload area
3. Click Deploy — you'll get a `*.vercel.app` URL in ~10 seconds

### Option B — Vercel CLI
```bash
npm i -g vercel
cd candidate-portfolio
vercel
# follow prompts, accept defaults
```

### Option C — Git + Vercel
1. Push this folder to a GitHub repo
2. Import the repo in the Vercel dashboard
3. Accept all defaults — no build command, no framework required

## Customize before sending

Open `candidates.js` to:
- Edit candidate copy, pitches, "Anastasis notes" (the gold-bar callouts)
- Adjust fit scores
- Add/remove candidates

Open `index.html` to:
- Change the headline copy in the hero
- Update the contact email (currently `didiero@anapro.co`) — also in `app.js` line ~211
- Edit the "what happens next" steps

## File structure

```
candidate-portfolio/
├── index.html       # main dashboard
├── styles.css       # all styling (matches brand site)
├── app.js           # rendering, filter/sort, modal, shortlist
├── candidates.js    # candidate data (edit copy here)
├── vercel.json      # security headers + clean URLs
└── README.md        # this file
```

## Privacy note

Phone numbers and email addresses from the candidate CVs have been collected in
`candidates.js` but are **not displayed** in the UI. The profile modal shows:
"Contact channels are released after engagement letter is signed." Adjust if you
want them shown.
