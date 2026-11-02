import React, { useEffect, useRef, useState } from 'react';

const DEMO_REWARDED_AD_UNIT = '/22639388115/rewarded_web_example';
const GPT_SCRIPT_URL = 'https://securepubads.g.doubleclick.net/tag/js/gpt.js';

interface RewardedSlot {
  addService: (service: PubAdsService) => RewardedSlot;
}

interface RewardedEvent {
  slot: RewardedSlot;
  makeRewardedVisible?: () => void;
  isEmpty?: boolean;
}

interface PubAdsService {
  addEventListener: (eventName: string, listener: (event: RewardedEvent) => void) => void;
}

interface GoogleTag {
  cmd: Array<() => void>;
  enums?: { OutOfPageFormat: { REWARDED: string } };
  defineOutOfPageSlot?: (adUnit: string, format: string) => RewardedSlot | null;
  pubads?: () => PubAdsService;
  enableServices?: () => void;
  display?: (slot: RewardedSlot) => void;
  destroySlots?: (slots: RewardedSlot[]) => void;
}

declare global {
  interface Window {
    googletag?: GoogleTag;
  }
}

let gptLoadPromise: Promise<void> | null = null;
let gptServicesEnabled = false;

const loadGooglePublisherTag = (): Promise<void> => {
  if (window.googletag?.defineOutOfPageSlot) return Promise.resolve();
  if (gptLoadPromise) return gptLoadPromise;

  window.googletag = window.googletag || { cmd: [] };
  gptLoadPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(`script[src="${GPT_SCRIPT_URL}"]`);
    const script = existingScript || document.createElement('script');

    script.async = true;
    script.src = GPT_SCRIPT_URL;
    script.crossOrigin = 'anonymous';
    script.onload = () => resolve();
    script.onerror = () => {
      gptLoadPromise = null;
      reject(new Error('Google Publisher Tag failed to load.'));
    };

    if (!existingScript) document.head.appendChild(script);
  });

  return gptLoadPromise;
};

interface GoogleRewardedAdProps {
  requestId: number | null;
  onComplete: () => void;
  onDismiss: () => void;
  allowContinueWithoutAd?: boolean;
}

export const GoogleRewardedAd: React.FC<GoogleRewardedAdProps> = ({
  requestId,
  onComplete,
  onDismiss,
  allowContinueWithoutAd = true,
}) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'showing' | 'unavailable'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const onCompleteRef = useRef(onComplete);
  const onDismissRef = useRef(onDismiss);
  const showAdRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
    onDismissRef.current = onDismiss;
  }, [onComplete, onDismiss]);

  useEffect(() => {
    if (requestId === null) {
      setStatus('idle');
      setErrorMessage(null);
      showAdRef.current = null;
      return;
    }

    let active = true;
    let slot: RewardedSlot | null = null;
    let rewardGranted = false;
    let resolved = false;
    showAdRef.current = null;
    setStatus('loading');
    setErrorMessage(null);

    const finish = (completed: boolean) => {
      if (resolved) return;
      resolved = true;
      if (slot) window.googletag?.destroySlots?.([slot]);
      showAdRef.current = null;
      if (!active) return;
      setStatus('idle');
      if (completed) onCompleteRef.current();
      else onDismissRef.current();
    };

    void loadGooglePublisherTag()
      .then(() => {
        if (!active || !window.googletag) return;

        const googletag = window.googletag;
        if (
          !googletag.defineOutOfPageSlot ||
          !googletag.enums?.OutOfPageFormat.REWARDED ||
          !googletag.pubads ||
          !googletag.enableServices ||
          !googletag.display
        ) {
          setErrorMessage('Google Publisher Tag did not initialize correctly.');
          setStatus('unavailable');
          return;
        }

        googletag.cmd.push(() => {
          if (!active) return;
          slot = googletag.defineOutOfPageSlot?.(
            DEMO_REWARDED_AD_UNIT,
            googletag.enums?.OutOfPageFormat.REWARDED || '',
          ) || null;

          if (!slot) {
            setStatus('unavailable');
            return;
          }

          const rewardedSlot = slot;
          const pubads = googletag.pubads?.();
          if (!pubads) {
            setErrorMessage('Google Publisher Tag could not initialize ads.');
            setStatus('unavailable');
            return;
          }
          rewardedSlot.addService(pubads);

          pubads.addEventListener('rewardedSlotReady', event => {
            if (event.slot !== rewardedSlot || !active) return;
            if (!event.makeRewardedVisible) {
              setStatus('unavailable');
              setErrorMessage('The demo ad was not ready to display.');
              return;
            }
            showAdRef.current = event.makeRewardedVisible;
            setStatus('ready');
          });
          pubads.addEventListener('rewardedSlotGranted', event => {
            if (event.slot === rewardedSlot) rewardGranted = true;
          });
          pubads.addEventListener('rewardedSlotClosed', event => {
            if (event.slot === rewardedSlot) finish(rewardGranted);
          });
          pubads.addEventListener('slotRenderEnded', event => {
            if (event.slot === rewardedSlot && event.isEmpty && active) setStatus('unavailable');
          });

          if (!gptServicesEnabled) {
            googletag.enableServices?.();
            gptServicesEnabled = true;
          }
          googletag.display?.(rewardedSlot);
        });
      })
      .catch(error => {
        if (!active) return;
        setErrorMessage(error instanceof Error ? error.message : 'Could not load the demo ad.');
        setStatus('unavailable');
      });

    return () => {
      active = false;
      showAdRef.current = null;
      if (slot) window.googletag?.destroySlots?.([slot]);
    };
  }, [requestId]);

  if (requestId === null || status === 'idle' || status === 'showing') return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/70 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="rewarded-ad-title"
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#191923] p-5 text-center shadow-2xl"
      >
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.3em] text-white/45">
          Advertisement
        </p>
        <h2 id="rewarded-ad-title" className="text-lg font-bold text-white">
          {status === 'loading' && 'Loading demo ad…'}
          {status === 'ready' && 'Watch an ad to continue'}
          {status === 'unavailable' && 'Demo ad unavailable'}
        </h2>
        {errorMessage && <p className="mt-2 text-sm text-red-300">{errorMessage}</p>}
        <div className="mt-5 flex gap-3">
          {status === 'ready' && (
            <button
              type="button"
              onClick={() => {
                try {
                  const showAd = showAdRef.current;
                  if (!showAd) throw new Error('The demo ad is no longer ready.');
                  showAd();
                  setStatus('showing');
                } catch (error) {
                  setErrorMessage(error instanceof Error ? error.message : 'Could not display the demo ad.');
                  setStatus('unavailable');
                }
              }}
              className="flex-1 rounded-xl bg-[#ffb540] px-4 py-3 font-bold text-black"
            >
              Watch ad
            </button>
          )}
          {status === 'unavailable' && allowContinueWithoutAd && (
            <button
              type="button"
              onClick={onCompleteRef.current}
              className="flex-1 rounded-xl bg-[#ffb540] px-4 py-3 font-bold text-black"
            >
              Continue
            </button>
          )}
          <button
            type="button"
            onClick={onDismissRef.current}
            className="flex-1 rounded-xl bg-white/10 px-4 py-3 font-semibold text-white"
          >
            {status === 'unavailable' ? 'Close' : 'Cancel'}
          </button>
        </div>
      </section>
    </div>
  );
};
