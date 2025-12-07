"use client";

import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { API_URLS } from "@/lib/constants";

interface AdSlotProps {
  placementKey: string;
  className?: string;
}

export function AdSlot({ placementKey, className = "" }: AdSlotProps) {
  const [adCode, setAdCode] = useState<string | null>(null);

  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Fetch all ads once and cache? Or fetch specific? 
    // The backend endpoint /ads returns all active ads.
    // Optimization: Use a context or SWR/React Query with stale time to avoid fetching on every slot mount if many slots.
    // For now, let's fetch simple.
    const fetchAd = async () => {
      try {
        const { data } = await axios.get(`${API_URLS.default}/api/ads`);
        const ad = data.find((a: any) => a.placement_key === placementKey);
        if (ad) {
          setAdCode(ad.ad_code);
        }
      } catch (e) {
        console.error("Failed to load ad", e);
      }
    };
    fetchAd();
  }, [placementKey]);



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
