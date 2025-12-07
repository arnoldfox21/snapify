"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePwaInstall } from "@/hooks/use-pwa-install";
import { cn } from "@/lib/utils";

interface PwaInstallButtonProps {
  className?: string;
}

export function PwaInstallButton({ className }: PwaInstallButtonProps) {
  const { isInstallable, installPwa } = usePwaInstall();

  if (!isInstallable) return null;

  return (
    <Button
      variant="outline"
      size="sm"
      className={cn("gap-2 border-primary/20 bg-primary/5 hover:bg-primary/10 text-primary", className)}
      onClick={installPwa}
    >
      <Download className="h-4 w-4" />
      <span className="hidden sm:inline">Install App</span>
      <span className="sm:hidden">Install</span>
    </Button>
  );
}
