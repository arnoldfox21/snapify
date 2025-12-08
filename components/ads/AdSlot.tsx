"use client";


import { useActiveAds } from "@/hooks/use-ads";

interface AdSlotProps {
  placementKey: string;
  className?: string;
  type?: "square" | "landscape" | "vertical";
}

export function AdSlot({ placementKey, className = "", type = "square" }: AdSlotProps) {
  const { data: ads } = useActiveAds();
  const adCode = ads?.find(ad => ad.placement_key === placementKey)?.ad_code;

  if (!adCode) return null;

  const typeStyles = {
    square: "min-h-[250px] w-full max-w-[300px]",
    landscape: "w-full min-h-[90px]",
    vertical: "min-h-[600px] w-[300px]"
  };

  return (
    <div className={`ad-slot-container flex justify-center items-center my-4 ${typeStyles[type]} ${className}`}>
      <div
        className="w-full h-full flex justify-center items-center"
        dangerouslySetInnerHTML={{
          __html: adCode
        }}
      />
    </div>
  );
}
