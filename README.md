# Company filings story
Live: https://filesure-story-beta.vercel.app

## Run it
npm install
npm run dev
npx vitest run

## How it works
load → validate → normalise → detect issues → build story → display

## Decisions
- A likely unit error is corrected and marked "assumed"
- Missing years stay blank, not zero
- Contradicting dates are flagged, not changed

## Limits
- The overdue date is approximate
- A unit error in the first or latest year isn't detected