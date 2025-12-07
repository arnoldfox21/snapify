"use client";

import { useEffect, useRef } from "react";
import { useActiveAds } from "@/hooks/use-ads";

interface AdSlotProps {
  placementKey: string;
  className?: string;
  type?: "square" | "landscape";
}

export function AdSlot({ placementKey, className = "", type = "square" }: AdSlotProps) {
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

  const height = type === "landscape" ? "90" : "300";

  return (
    <div className={`ad-slot-container ${className} flex justify-center items-center my-4`}>
      <iframe
        ref={iframeRef}
        title={`Ad ${placementKey}`}
        width="100%"
        height={height}
        style={{ border: "none", overflow: "hidden" }}
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      />
    </div>
  );
}
