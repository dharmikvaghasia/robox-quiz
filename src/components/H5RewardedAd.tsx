import React, { useEffect, useRef, useState } from 'react';

interface H5AdBreakOptions {
  type: 'reward';
  name: string;
  beforeReward: (showAd: () => void) => void;
  afterAd?: () => void;
  adViewed: () => void;
  adDismissed: () => void;
  adBreakDone: (placementInfo?: { breakStatus?: string }) => void;
}

declare global {
  interface Window {
    adBreak?: (options: H5AdBreakOptions) => void;
    adConfig?: (options: { preloadAdBreaks: 'on' | 'auto'; sound: 'on' | 'off' }) => void;
  }
}

interface H5RewardedAdProps {
  requestId: number | null;
  onComplete: () => void;
  onDismiss: () => void;
  allowContinueWithoutAd?: boolean;
}

let adConfigInitialized = false;
const AD_START_TIMEOUT_MS = 10_000;
const AD_COMPLETION_TIMEOUT_MS = 120_000;

export const H5RewardedAd: React.FC<H5RewardedAdProps> = ({
  requestId,
  onComplete,
  onDismiss,
  allowContinueWithoutAd = true,
}) => {
  const [status, setStatus] = useState<'idle' | 'ready' | 'loading' | 'showing' | 'unavailable'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const onCompleteRef = useRef(onComplete);
  const onDismissRef = useRef(onDismiss);
  const startAdRef = useRef<() => void>(() => {});
  const continueRef = useRef<() => void>(() => {});
  const dismissRef = useRef<() => void>(() => {});

  useEffect(() => {
    onCompleteRef.current = onComplete;
    onDismissRef.current = onDismiss;
  }, [onComplete, onDismiss]);

  useEffect(() => {
    if (requestId === null) {
      setStatus('idle');
      setErrorMessage(null);
      startAdRef.current = () => {};
      continueRef.current = () => {};
      dismissRef.current = () => {};
      return;
    }

    let active = true;
    let resolved = false;
    let rewardStarted = false;
    let timedOut = false;
    let startTimeout: number | null = null;
    setStatus('ready');
    setErrorMessage(null);

    const clearStartTimeout = () => {
      if (startTimeout !== null) {
        window.clearTimeout(startTimeout);
        startTimeout = null;
      }
    };

    const finish = (completed: boolean) => {
      if (resolved) return;
      resolved = true;
      clearStartTimeout();
      if (!active) return;
      setStatus('idle');
      if (completed) onCompleteRef.current();
      else onDismissRef.current();
    };
    continueRef.current = () => finish(true);
    dismissRef.current = () => finish(false);

    startAdRef.current = () => {
      console.log("CLick")
      if (typeof window.adBreak !== 'function' || typeof window.adConfig !== 'function') {
        setErrorMessage('Google rewarded ads have not loaded. Please try again in a moment.');
        setStatus('unavailable');
        return;
      }

      setStatus('loading');
      startTimeout = window.setTimeout(() => {
        if (!active || resolved || rewardStarted) return;
        timedOut = true;
        setErrorMessage('No rewarded ad started within 10 seconds. Please try again.');
        setStatus('unavailable');
      }, AD_START_TIMEOUT_MS);

      try {
        if (!adConfigInitialized) {
          window.adConfig({ preloadAdBreaks: 'on', sound: 'off' });
          adConfigInitialized = true;
        }

        window.adBreak({
          type: 'reward',
          name: 'rewarded-ad',
          beforeReward: showAd => {
            if (!active || resolved || timedOut) return;
            rewardStarted = true;
            clearStartTimeout();
            setStatus('showing');
            startTimeout = window.setTimeout(() => {
              if (!active || resolved || timedOut) return;
              timedOut = true;
              setErrorMessage('The rewarded ad did not finish in time. Please try again.');
              setStatus('unavailable');
            }, AD_COMPLETION_TIMEOUT_MS);
            try {
              showAd();
            } catch (error) {
              clearStartTimeout();
              setErrorMessage(error instanceof Error ? error.message : 'Could not display the H5 rewarded ad.');
              setStatus('unavailable');
            }
          },
          adViewed: () => {
            if (!active || resolved || timedOut) return;
            finish(true);
          },
          adDismissed: () => {
            if (!active || resolved || timedOut) return;
            finish(false);
          },
          adBreakDone: placementInfo => {
            if (!active || resolved || timedOut) return;
            clearStartTimeout();
            if (placementInfo?.breakStatus === 'dismissed') {
              finish(false);
              return;
            }
            if (placementInfo?.breakStatus === 'viewed') {
              finish(true);
              return;
            }
            if (allowContinueWithoutAd) {
              finish(true);
              return;
            }
            setErrorMessage(
              'No H5 rewarded ad is available right now.',
            );
            setStatus('unavailable');
          },
        });
      } catch (error) {
        clearStartTimeout();
        setErrorMessage(error instanceof Error ? error.message : 'Could not start the H5 rewarded ad.');
        setStatus('unavailable');
      }
    };

    return () => {
      active = false;
      clearStartTimeout();
      startAdRef.current = () => {};
      continueRef.current = () => {};
      dismissRef.current = () => {};
    };
  }, [requestId]);

  if (requestId === null || status === 'idle') return null;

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
          {status === 'ready' && 'Watch an ad to continue'}
          {status === 'loading' && 'Starting rewarded ad…'}
          {status === 'showing' && 'Watch the full ad to earn your reward'}
          {status === 'unavailable' && 'Rewarded ad unavailable'}
        </h2>
        {errorMessage && <p className="mt-2 text-sm text-red-300">{errorMessage}</p>}
        <div className="mt-5 flex gap-3">
          {status === 'ready' && (
            <button
              type="button"
              onClick={() => startAdRef.current()}
              className="flex-1 rounded-xl bg-[#ffb540] px-4 py-3 font-bold text-black"
            >
              Watch ad
            </button>
          )}
          {status === 'unavailable' && allowContinueWithoutAd && (
            <button
              type="button"
              onClick={() => continueRef.current()}
              className="flex-1 rounded-xl bg-[#ffb540] px-4 py-3 font-bold text-black"
            >
              Continue
            </button>
          )}
          {status !== 'loading' && status !== 'showing' && (
            <button
              type="button"
              onClick={() => dismissRef.current()}
              className="flex-1 rounded-xl bg-white/10 px-4 py-3 font-semibold text-white"
            >
              {status === 'unavailable' ? 'Close' : 'Cancel'}
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
