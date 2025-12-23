"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useAdminConfig } from "@/hooks/use-admin";
import { Globe, Shield, Save, RefreshCw } from "lucide-react";
import { Separator } from "@/components/ui/separator"; // Need separate, assuming shadcn

export default function ConfigurationPage() {
  const { data: config, isLoading, updateConfig, isUpdating } = useAdminConfig();

  const [siteName, setSiteName] = useState("");
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [enableNews, setEnableNews] = useState(true);
  const [enableTurnstile, setEnableTurnstile] = useState(true);

  // Sync state when data is loaded
  useEffect(() => {
    if (config) {
      if (config.site_settings) {
        setSiteName(config.site_settings.site_name || "");
        setMaintenanceMode(config.site_settings.maintenance_mode || false);
      }
      if (config.features) {
        setEnableNews(config.features.enable_news !== false);
        setEnableTurnstile(config.features.enable_turnstile !== false);
      }
    }
  }, [config]);

  const handleSave = () => {
    const updates = {
      site_settings: {
        ...config.site_settings,
        site_name: siteName,
        maintenance_mode: maintenanceMode
      },
      features: {
        ...config.features,
        enable_news: enableNews,
        enable_turnstile: enableTurnstile
      }
    };
    updateConfig(updates);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Configuration</h1>
          <p className="text-muted-foreground mt-1">Manage your website's global settings and features.</p>
        </div>
        <Button onClick={handleSave} disabled={isUpdating} size="lg" className="shadow-sm">
          {isUpdating ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          {isUpdating ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              <CardTitle>General Settings</CardTitle>
            </div>
            <CardDescription>Basic information and status of your website.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-2">
              <Label htmlFor="siteName" className="text-base font-medium">Site Name</Label>
              <p className="text-sm text-muted-foreground mb-2">The name of your application displayed in the title bar and emails.</p>
              <Input
                id="siteName"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="max-w-md"
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between rounded-lg border p-4 shadow-sm bg-muted/40">
              <div className="space-y-0.5">
                <Label className="text-base font-medium">Maintenance Mode</Label>
                <div className="text-sm text-muted-foreground">
                  Prevent users from accessing the site while you perform updates.
                </div>
              </div>
              <Switch
                checked={maintenanceMode}
                onCheckedChange={setMaintenanceMode}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle>Feature Management</CardTitle>
            </div>
            <CardDescription>Enable or disable specific features of the application.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4 shadow-sm bg-muted/40">
              <div className="space-y-0.5">
                <Label className="text-base font-medium">Turnstile Verification</Label>
                <div className="text-sm text-muted-foreground">
                  Enable Cloudflare Turnstile CAPTCHA to protect against bots.
                </div>
              </div>
              <Switch
                checked={enableTurnstile}
                onCheckedChange={setEnableTurnstile}
              />
            </div>

            <div className="flex items-center justify-between rounded-lg border p-4 shadow-sm bg-muted/40">
              <div className="space-y-0.5">
                <Label className="text-base font-medium">News Section</Label>
                <p className="text-sm text-muted-foreground">Display the news and updates page to users.</p>
              </div>
              <Switch
                checked={enableNews}
                onCheckedChange={setEnableNews}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
