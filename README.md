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

The RBX quiz also uses Google's public GPT rewarded-ad demo unit on questions
1, 3, and 5. This is for testing only; replace the demo unit in
`src/components/GoogleRewardedAd.tsx` with your own Google Ad Manager rewarded
ad unit before serving production ads. If no demo ad is available, the player
can continue without one.
