"use client";

import { useEffect, useRef } from "react";
import { useActiveAds } from "@/hooks/use-ads";

interface AdSlotProps {
  placementKey: string;
  className?: string;
}

export function AdSlot({ placementKey, className = "" }: AdSlotProps) {
  const { data: ads } = useActiveAds();
  const adCode = ads?.find(ad => ad.placement_key === placementKey)?.ad_code;

  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (adCode && iframeRef.current) {
      const doc = iframeRef.current.contentWindow?.document;
      if (doc) {
        doc.open();
        doc.write(adCode);
        doc.close();
      }
    }
  }, [adCode]);

  if (!adCode) return null;

  return (
    <div className={`ad-slot-container ${className} flex justify-center items-center my-4`}>
      <iframe
        ref={iframeRef}
        title={`Ad ${placementKey}`}
        width="100%"
        height="300"
        style={{ border: "none", overflow: "hidden" }}
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
}
