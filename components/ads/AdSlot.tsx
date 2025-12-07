"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { API_URLS } from "@/lib/constants";

interface AdSlotProps {
  placementKey: string;
  className?: string;
}

export function AdSlot({ placementKey, className = "" }: AdSlotProps) {
  const [adCode, setAdCode] = useState<string | null>(null);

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

  if (!adCode) return null;

  return (
    <div className={`ad-slot-container ${className}`}>
      {/* Dangerously set inner HTML for ad scripts */}
      {/* Note: Scripts inserted via innerHTML usually don't execute. 
          We might need a more robust way to execute script tags (like creating script elements manually).
          For Google Ads (ins tags + script src), typically the script src is global in head, 
          and body has <ins>. 
          If adCode contains <script> tags, we need to handle them.
      */}
      <div ref={(node) => {
        if (node && adCode) {
          node.innerHTML = adCode;
          // Execute scripts
          Array.from(node.querySelectorAll("script")).forEach(oldScript => {
            const newScript = document.createElement("script");
            Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
            newScript.appendChild(document.createTextNode(oldScript.innerHTML));
            oldScript.parentNode?.replaceChild(newScript, oldScript);
          });
        }
      }} />
    </div>
  );
}
