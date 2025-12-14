"use client";

import Link from "next/link";
import { ArrowLeft, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AdSlot } from "@/components/ads/AdSlot";
import { useTranslation } from "react-i18next";

interface ToolLayoutProps {
  title: string;
  description: string;
  icon: LucideIcon | React.ComponentType<{ className?: string }>;
  iconColor?: string;
  iconBgColor?: string;
  children: React.ReactNode;
  sidebarContent?: React.ReactNode;
  backHref?: string;
  backLabel?: string;
}

export default function ToolLayout({
  title,
  description,
  icon: Icon,
  iconColor = "text-primary",
  iconBgColor = "bg-primary/10",
  children,
  sidebarContent,
  backHref = "/social-media",
  backLabel = "Back to Social Media Tools",
}: ToolLayoutProps) {
  const { t } = useTranslation('common');

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-10 text-start">
        <Button variant="ghost" asChild className="mb-6 hover:bg-transparent p-0">
          <Link href={backHref} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>
        </Button>
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className={`p-3 rounded-2xl shadow-lg border border-gray-700/10 ${iconBgColor}`}>
            <Icon className={`h-8 w-8 ${iconColor}`} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
            {title}
          </h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          {children}
        </div>

        <div className="lg:col-span-1 space-y-8">
          <div className="sticky top-24 space-y-6">
            <div className="bg-card/50 p-4 flex flex-col items-center text-center">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{t('advertisement')}</span>
              <AdSlot placementKey="vertical" type="vertical" className="mx-auto shadow-md rounded-lg overflow-hidden mt-2" />
            </div>

            {sidebarContent}
          </div>
        </div>
      </div>
    </div>
  );
}
