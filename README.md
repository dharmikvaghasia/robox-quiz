<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`

## Google AdSense

Create a responsive Display ad unit in your AdSense account, then set
`VITE_ADSENSE_CLIENT_ID` (your `ca-pub-...` publisher ID) and
`VITE_ADSENSE_SLOT_ID` (the ad unit's slot ID) in `.env.local`.
The root page (`/`) lists all quizzes. Each quiz displays the labeled ad below
its answer choices. AdSense must approve the site and ad unit before live ads
can be served.

Rewarded ads use Google's `window.adBreak` Ad Placement API for quiz rewards
and the low-coins reward. `index.html` installs the `adBreak` and `adConfig`
queue wrappers before the app starts, and loads the required GPT and AdSense
scripts. Rewards are granted after `adViewed`, with the final `adBreakDone`
status used as a fallback only when it confirms the ad was viewed. Ads are only
served when the AdSense account, site, and rewarded-ad inventory are eligible;
the API may also decide not to show an ad for a particular request.
