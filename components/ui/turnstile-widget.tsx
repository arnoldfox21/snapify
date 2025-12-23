"use client";

import dynamic from "next/dynamic";
import { TURNSFILE_API_KEY } from "@/lib/constants";

const Turnstile = dynamic(() => import("react-turnstile"), {
  ssr: false,
  loading: () => <div className="w-[300px] h-[65px]" />
});


interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onError?: (error: unknown) => void;
}

import { useConfig } from "@/components/providers/config-provider";

export function TurnstileWidget({ onVerify, onError }: TurnstileWidgetProps) {
  const { config } = useConfig();
  const enableTurnstile = config.features?.enable_turnstile !== false;

  if (!TURNSFILE_API_KEY || !enableTurnstile) {
    return null;
  }

  return (
    <div className="my-4 flex justify-center">
      <Turnstile
        sitekey={TURNSFILE_API_KEY || ""}
        onVerify={onVerify}
        onError={onError}
        theme="light"
      />
    </div>
  );
}
