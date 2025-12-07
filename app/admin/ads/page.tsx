"use client";

import { useAdminAds } from "@/hooks/use-admin";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { Plus } from "lucide-react";

export default function AdsManagementPage() {
  const { ads, updateAd, createAd, isLoading, isUpdating } = useAdminAds();
  const [newAd, setNewAd] = useState({ placement_key: "", label: "", ad_code: "" });

  const handleUpdate = async (id: string, updates: any) => {
    await updateAd({ id, data: updates });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAd.placement_key || !newAd.label) return;
    await createAd(newAd);
    setNewAd({ placement_key: "", label: "", ad_code: "" });
  };

  if (isLoading) return <div>Loading ads...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Ad Management</h1>
        <p className="text-muted-foreground">Manage ad slots and codes across the website.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create New Ad Slot</CardTitle>
          <CardDescription>Define a new placement area.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="flex gap-4 items-end">
            <div className="space-y-2 flex-1">
              <Label>Label</Label>
              <Input
                placeholder="e.g. Header Banner"
                value={newAd.label}
                onChange={e => setNewAd({ ...newAd, label: e.target.value })}
              />
            </div>
            <div className="space-y-2 flex-1">
              <Label>Placement Key</Label>
              <Input
                placeholder="e.g. header-banner"
                value={newAd.placement_key}
                onChange={e => setNewAd({ ...newAd, placement_key: e.target.value })}
              />
            </div>
            <Button type="submit"><Plus className="w-4 h-4 mr-2" /> Add Slot</Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-6">
        {ads.map((ad: any) => (
          <Card key={ad.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="space-y-1">
                <CardTitle className="text-base font-semibold">{ad.label}</CardTitle>
                <p className="text-sm text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded inline-block">
                  {ad.placement_key}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Label htmlFor={`active-${ad.id}`} className="text-sm">Active</Label>
                <Switch
                  id={`active-${ad.id}`}
                  checked={ad.is_active}
                  onCheckedChange={(checked) => handleUpdate(ad.id, { is_active: checked })}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label>Ad Code (HTML/JS)</Label>
                <Textarea
                  className="font-mono text-xs h-32"
                  value={ad.ad_code || ""}
                  onChange={(e) => {
                    // For better UX, we might want to debounce this or use a save button.
                    // For now, let's assume we update on blur or have a save button.
                    // A save button per card is safer.
                  }}
                // Let's make it controlled with local state if we want real-time editing, 
                // or better, just use a form per card or a "Update" button.
                // To keep it simple, I'll add a local state wrapper or just an update button.
                />
                <AdCodeEditor ad={ad} onSave={(code) => handleUpdate(ad.id, { ad_code: code })} />
              </div>
            </CardContent>
          </Card>
        ))}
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
