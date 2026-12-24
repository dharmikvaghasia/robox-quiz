<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Run the app:
   `npm run dev`
3. Run with local-only test ads:
   `npm run dev:test`

`npm run dev:test` shows a placeholder for display ads and enables Google's
Ad Placement API testing mode (`data-adbreak-test="on"`) for rewarded ads.
Google's test mode displays mock rewarded ads instead of requesting real ads.
See [Google's Ad Placement API testing modes](https://developers.google.com/ad-placement/docs/test)
for test behavior, including the alternating ad/no-ad scenarios.
Use the regular `npm run dev` and `npm run build` commands for the live-ad
integration.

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
scripts. Started rewarded ads resolve through `adViewed` or the post-ad
callbacks; `adDismissed` cancels the reward. Ads are only
served when the AdSense account, site, and rewarded-ad inventory are eligible;
the API may also decide not to show an ad for a particular request.
