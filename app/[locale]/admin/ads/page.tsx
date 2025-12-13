"use client";

import { useAdminAds } from "@/hooks/use-admin";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { Plus } from "lucide-react";

export default function AdsManagementPage() {
  const { ads, updateAd, createAd, isLoading } = useAdminAds();

  const ALLOWED_SLOTS = [
    { key: "square", label: "Global Square Ad (300x300)" },
    { key: "landscape", label: "Global Landscape Ad (Responsive/90px)" },
    { key: "vertical", label: "Global Vertical Ad (300x600)" },
  ];

  const handleUpdate = async (id: string, updates: any) => {
    await updateAd({ id, data: updates });
  };

  const handleCreate = async (key: string, label: string) => {
    await createAd({ placement_key: key, label, ad_code: "" });
  };

  if (isLoading) return <div>Loading ads...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Ad Management</h1>
        <p className="text-muted-foreground">Manage specific ad slots for the website.</p>
      </div>

      <div className="grid gap-6">
        {ALLOWED_SLOTS.map((slot) => {
          const existingAd = ads.find((a: any) => a.placement_key === slot.key);

          if (!existingAd) {
            return (
              <Card key={slot.key} className="border-dashed">
                <CardHeader>
                  <CardTitle>{slot.label}</CardTitle>
                  <CardDescription>Slot {slot.key} is not configured yet.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button onClick={() => handleCreate(slot.key, slot.label)}>
                    <Plus className="w-4 h-4 mr-2" /> Initialize Slot
                  </Button>
                </CardContent>
              </Card>
            );
          }

          return (
            <Card key={existingAd.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-base font-semibold">{slot.label}</CardTitle>
                  <p className="text-sm text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded inline-block">
                    {existingAd.placement_key}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Label htmlFor={`active-${existingAd.id}`} className="text-sm">Active</Label>
                  <Switch
                    id={`active-${existingAd.id}`}
                    checked={existingAd.is_active}
                    onCheckedChange={(checked) => handleUpdate(existingAd.id, { is_active: checked })}
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label>Ad Code (HTML/JS)</Label>
                  {/* Using AdCodeEditor for updates */}
                  <AdCodeEditor ad={existingAd} onSave={(code) => handleUpdate(existingAd.id, { ad_code: code })} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function AdCodeEditor({ ad, onSave }: { ad: any, onSave: (code: string) => void }) {
  const [code, setCode] = useState(ad.ad_code || "");
  const [isDirty, setIsDirty] = useState(false);

  return (
    <div className="space-y-2">
      <Textarea
        className="font-mono text-xs h-32"
        value={code}
        onChange={(e) => {
          setCode(e.target.value);
          setIsDirty(true);
        }}
        placeholder="<!-- Paste Google Ads code here -->"
      />
      {isDirty && (
        <div className="flex justify-end">
          <Button size="sm" onClick={() => { onSave(code); setIsDirty(false); }}>
            Save Changes
          </Button>
        </div>
      )}
    </div>
  );
}
