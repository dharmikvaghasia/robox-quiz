import React, { useEffect, useRef } from 'react';

interface AdSenseWindow extends Window {
  adsbygoogle?: Array<Record<string, unknown>>;
}

const clientId = 'ca-pub-4575195873243785';
const adSlotId = '9852606619';
const isTestAdMode = import.meta.env.VITE_AD_MODE === 'test';


export const GoogleAd: React.FC = () => {
  const adRef = useRef<HTMLElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (isTestAdMode || !clientId || !adSlotId || initialized.current || !adRef.current) return;

    const scriptSelector = `script[data-ad-client="${clientId}"]`;
    if (!document.querySelector(scriptSelector)) {
      const script = document.createElement('script');
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.dataset.adClient = String(clientId);
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
      document.head.appendChild(script);
    }

    const adsWindow = window as AdSenseWindow;
    adsWindow.adsbygoogle = adsWindow.adsbygoogle || [];
    adsWindow.adsbygoogle.push({});
    initialized.current = true;
  }, []);

  return (
    <aside
      ref={adRef}
      aria-label="Advertisement"
      className="w-full my-2 rounded-xl border border-white/10 bg-black/10 p-2"
    >
      <p className="mb-1 text-center text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">
        Advertisement
      </p>
      {isTestAdMode ? (
        <div className="flex min-h-[250px] items-center justify-center rounded-lg border border-dashed border-white/15 text-center text-xs font-semibold tracking-wider text-white/45">
          TEST AD - Local simulation
        </div>
      ) : clientId && adSlotId ? (
        <ins
          className="adsbygoogle block min-h-[250px] w-full"
          style={{ display: 'block' }}
          data-ad-client={clientId}
          data-ad-slot={adSlotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div className="flex min-h-[250px] items-center justify-center rounded-lg bg-white/[0.03] text-center text-xs text-white/35">
          Configure the AdSense client and ad slot to display ads here.
        </div>
      )}
    </aside>
  );
};
