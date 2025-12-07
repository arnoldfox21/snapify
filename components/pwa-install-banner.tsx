"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePwaInstall } from "@/hooks/use-pwa-install";
import Image from "next/image";

export function PwaInstallBanner() {
  const { isInstallable, installPwa } = usePwaInstall();
  const [isVisible, setIsVisible] = useState(true);

  // If not installable or user closed it, don't show
  if (!isInstallable || !isVisible) return null;

  return (
    <div className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white lg:hidden">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white p-1 rounded-lg shadow-sm">
            <Image src="/apple-touch-icon.png" alt="App Icon" width={32} height={32} className="rounded-md" />
          </div>
          <div>
            <p className="font-semibold text-sm">Install Snapify App</p>
            <p className="text-xs text-blue-100">Add to Home Screen for fast access</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={installPwa}
            className="whitespace-nowrap h-8 px-3 text-xs font-semibold"
          >
            Install
          </Button>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Close banner"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
