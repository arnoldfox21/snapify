"use client";

import dynamic from "next/dynamic";
import { TURNSFILE_API_KEY, ENABLE_TURNSTILE } from "@/lib/constants";

// Dynamically import Turnstile with SSR disabled to prevent hydration mismatch
const Turnstile = dynamic(() => import("react-turnstile"), {
  ssr: false,
  loading: () => <div className="w-[300px] h-[65px]" /> // Placeholder to prevent layout shift
});

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onError?: (error: any) => void;
}

export function TurnstileWidget({ onVerify, onError }: TurnstileWidgetProps) {
  console.log(ENABLE_TURNSTILE);
  if (!ENABLE_TURNSTILE) {
    return null;
  }

  return (
    <div className="my-4 flex justify-center">
      <Turnstile
        sitekey={TURNSFILE_API_KEY}
        onVerify={onVerify}
        onError={onError}
        theme="light"
      />
    </div>
  );
}
