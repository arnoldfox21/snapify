"use client";

import { useEffect, useRef } from "react";
import { useActiveAds } from "@/hooks/use-ads";

interface AdSlotProps {
  placementKey: string;
  className?: string;
  type?: "square" | "landscape" | "vertical";
}

export function AdSlot({ placementKey, className = "", type = "square" }: AdSlotProps) {
  const { data: ads } = useActiveAds();
  const adCode = ads?.find(ad => ad.placement_key === placementKey)?.ad_code;
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !adCode) return;

    const oldScripts = containerRef.current.querySelectorAll("script");
    oldScripts.forEach(script => script.remove());

    const temp = document.createElement("div");
    temp.innerHTML = adCode;

    const scripts = temp.querySelectorAll("script");

    scripts.forEach(oldScript => {
      const newScript = document.createElement("script");

      [...oldScript.attributes].forEach(attr => {
        newScript.setAttribute(attr.name, attr.value);
      });

      if (oldScript.innerHTML) {
        newScript.innerHTML = oldScript.innerHTML;
      }

      containerRef.current?.appendChild(newScript);
    });

  }, [adCode]);

  if (!adCode) return null;

  const typeStyles = {
    square: "min-h-[250px] w-full max-w-[300px]",
    landscape: "w-full min-h-[90px]",
    vertical: "min-h-[600px] w-[300px]"
  };

  return (
    <div className={`ad-slot-container flex justify-center items-center my-4 ${typeStyles[type]} ${className}`}>
      <div
        ref={containerRef}
        className="w-full h-full flex justify-center items-center"
        dangerouslySetInnerHTML={{ __html: adCode }}
      />
    </div>
  );
}
