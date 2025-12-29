import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Layers as LayersIcon, Sliders } from "lucide-react";

export interface EditorRightPanelProps {
    properties: React.ReactNode;
    layers: React.ReactNode;
}

export const EditorRightPanel = ({ properties, layers }: EditorRightPanelProps) => {
    return (
        <div className="flex flex-col h-full">
            <Tabs defaultValue="design" className="flex-1 flex flex-col h-full">
                <div className="px-4 py-3 border-b border-border">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="design" className="text-xs">
                            <Sliders className="w-3 h-3 mr-2" />
                            Design
                        </TabsTrigger>
                        <TabsTrigger value="layers" className="text-xs">
                            <LayersIcon className="w-3 h-3 mr-2" />
                            Layers
                        </TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="design" className="flex-1 overflow-y-auto mt-0 p-0">
                    {properties}
                </TabsContent>

                <TabsContent value="layers" className="flex-1 overflow-y-auto mt-0 p-0">
                    {layers}
                </TabsContent>
            </Tabs>
        </div>
    );
};
