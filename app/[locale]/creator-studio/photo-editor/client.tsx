
"use client";

import { useRef, useEffect, useState } from "react";
import { Toolbar } from "./components/layout/Toolbar";
import { PropertiesPanel } from "./components/panels/PropertiesPanel";
import { useEditor } from "./hooks/useEditor";
import { LayersPanel } from "./components/panels/LayersPanel";
import { Header } from "./components/layout/Header";
import { CanvasArea } from "./components/canvas/CanvasArea";
import { useHistory } from "./hooks/useHistory";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ExportDialog } from "./components/features/export/ExportDialog";
import { Check, X, Crop } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditorLayout } from "./components/layout/EditorLayout";
import { EditorRightPanel } from "./components/panels/EditorRightPanel";
import { MobileNavigation } from "./components/layout/MobileNavigation";
import { MobileAddElements } from "./components/layout/MobileAddElements";
import { StickerPanel } from "./components/panels/StickerPanel";

export default function PhotoEditorClient() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { canvas, initCanvas, addImage, layers, activeObject, addText, addRectangle, addCircle, addSticker, updateActiveObject, applyFilter, applyPreset, download, resizeCanvas, canvasSize, zoom, setZoom, moveUp, moveDown, deleteObject, addCrop, fitToImage, isCropping, performCrop, cancelCrop, cropType, isGlobalFilterMode, setIsGlobalFilterMode, isDirty } = useEditor();
    const { undo, redo, canUndo, canRedo } = useHistory(canvas);

    const [isExportOpen, setIsExportOpen] = useState(false);
    const [isMobileAlertVisible, setIsMobileAlertVisible] = useState(false);

    // Show mobile alert when dirty state changes to true
    useEffect(() => {
        if (isDirty) {
            setIsMobileAlertVisible(true);
        }
    }, [isDirty]);

    // Mobile State
    const [activeMobileSheet, setActiveMobileSheet] = useState<'layers' | 'properties' | 'add' | 'stickers' | null>(null);

    // Desktop: we can have a state to auto-switch tabs if desired, but default tabs work fine.
    // However, if we click 'Stickers' in toolbar, we ideally want to switch the RightPanel tab to 'stickers'.
    // Since basic Tabs component is uncontrolled in internal state (using defaultValue), we might need to control it
    // OR just use mobile sheet for stickers on desktop too? No, desktop should use sidebar.
    // For now, let's keep it simple: Clicking sticker button toggles the Sticker Tab if we control the tab value.
    // Let's rely on user clicking the tab manually on desktop OR implementation of controlled tabs later. 
    // Actually, let's just make the Toolbar Sticker button strictly for Mobile Sheet triggering, 
    // OR make it focus the Stickers tab on desktop. 
    // Easier: Toolbar "Stickers" button opens Mobile Sheet on Mobile. On Desktop, maybe it does nothing/alerts? 
    // Better: Make Toolbar Sticker button switch the tab. We need state for activeRightTab.
    // BUT for this iteration, let's just enable the Stickers tab in the panel.

    // Controlled Tab State for Desktop
    const [activeRightTab, setActiveRightTab] = useState("design");

    useEffect(() => {
        if (containerRef.current && !canvas) {
            initCanvas(containerRef.current);
        }
    }, [canvas]);

    // Mobile Logic
    const closeMobileSheet = () => setActiveMobileSheet(null);

    const stickersNode = (
        <StickerPanel onAddSticker={(url) => {
            addSticker(url);
            closeMobileSheet();
            // Popover auto-closes on interaction usually if button is inside.
        }} />
    );

    const headerNode = (
        <Header
            onDownload={() => setIsExportOpen(true)}
            onUndo={undo}
            onRedo={redo}
            canUndo={canUndo}
            canRedo={canRedo}
            isDirty={isDirty}
        />
    );

    const toolbarNode = (
        <Toolbar
            onAddImage={addImage}
            onAddText={addText}
            onAddRectangle={addRectangle}
            onAddCircle={addCircle}
            onCrop={addCrop}
            onToggleFilters={() => setIsGlobalFilterMode(!isGlobalFilterMode)}
            onToggleStickers={() => {
                setActiveMobileSheet('stickers');
            }}
            activeType={activeObject?.type}
            isCropping={isCropping}
            isGlobalFilterMode={isGlobalFilterMode}
            isStickerMode={activeMobileSheet === 'stickers'}
            stickerPopoverContent={stickersNode}
        />
    );

    const propertiesNode = (
        <PropertiesPanel
            activeObject={activeObject}
            onUpdate={updateActiveObject}
            onApplyFilter={applyFilter}
            onApplyPreset={applyPreset}
            canvasSize={canvasSize}
            onResize={resizeCanvas}
            onFitToImage={fitToImage}
            zoom={zoom}
            onZoomChange={setZoom}
            layers={layers}
            isGlobalFilterMode={isGlobalFilterMode}
        />
    );

    const layersNode = (
        <LayersPanel
            layers={layers}
            activeObject={activeObject}
            onMoveUp={moveUp}
            onMoveDown={moveDown}
            onDelete={deleteObject}
        />
    );



    const rightPanelNode = (
        <EditorRightPanel
            properties={propertiesNode}
            layers={layersNode}
        />
    );

    // Mobile Bottom Logic
    const mobileBottomNode = (
        <MobileNavigation
            onToggleLayers={() => setActiveMobileSheet(activeMobileSheet === 'layers' ? null : 'layers')}
            onToggleProperties={() => setActiveMobileSheet(activeMobileSheet === 'properties' ? null : 'properties')}
            onAdd={() => setActiveMobileSheet(activeMobileSheet === 'add' ? null : 'add')}
            activeTab={activeMobileSheet === 'layers' ? 'layers' : (activeMobileSheet === 'properties' ? 'properties' : (activeMobileSheet === 'add' ? 'add' : null))}
        />
    );

    return (
        <>
            <EditorLayout
                header={headerNode}
                toolbar={toolbarNode}
                canvas={<CanvasArea containerRef={containerRef} zoom={zoom} />}
                propertiesStats={rightPanelNode}
                bottomBar={mobileBottomNode}
            />

            <ExportDialog
                open={isExportOpen}
                onOpenChange={setIsExportOpen}
                onExport={download}
                canvasSize={canvasSize}
            />

            {/* Mobile Sheets */}
            <Sheet open={activeMobileSheet === 'layers'} onOpenChange={(open) => !open && closeMobileSheet()}>
                <SheetContent side="bottom" className="h-[50vh] flex flex-col p-0">
                    <SheetHeader className="p-4 pb-0"><SheetTitle>Layers</SheetTitle></SheetHeader>
                    <div className="flex-1 overflow-y-auto p-4 pt-2">
                        {layersNode}
                    </div>
                </SheetContent>
            </Sheet>

            <Sheet open={activeMobileSheet === 'properties'} onOpenChange={(open) => !open && closeMobileSheet()}>
                <SheetContent side="bottom" className="h-[60vh] flex flex-col p-0">
                    <SheetHeader className="p-4 pb-0"><SheetTitle>Properties</SheetTitle></SheetHeader>
                    <div className="flex-1 overflow-y-auto p-4 pt-2">
                        {propertiesNode}
                    </div>
                </SheetContent>
            </Sheet>

            <Sheet open={activeMobileSheet === 'stickers'} onOpenChange={(open) => !open && closeMobileSheet()}>
                <SheetContent side="bottom" className="h-[50vh] flex flex-col p-0">
                    <SheetHeader className="p-4 pb-0"><SheetTitle>Stickers</SheetTitle></SheetHeader>
                    <div className="flex-1 overflow-y-auto p-4 pt-2">
                        {stickersNode}
                    </div>
                </SheetContent>
            </Sheet>

            <Sheet open={activeMobileSheet === 'add'} onOpenChange={(open) => !open && closeMobileSheet()}>
                <SheetContent side="bottom" className="h-auto max-h-[85vh] flex flex-col p-4">
                    <SheetHeader className="mb-4">
                        <SheetTitle>Add Elements</SheetTitle>
                    </SheetHeader>
                    <div className="flex-1 overflow-y-auto">
                        <MobileAddElements
                            onAddImage={addImage}
                            onAddText={addText}
                            onAddRectangle={addRectangle}
                            onAddCircle={addCircle}
                            onCrop={addCrop}
                            onToggleStickers={() => setActiveMobileSheet('stickers')}
                            onClose={closeMobileSheet}
                        />
                    </div>
                </SheetContent>
            </Sheet>

            {/* Unsaved Changes Info Alert (Mobile Fixed Bottom) */}
            {isDirty && isMobileAlertVisible && (
                <div className="fixed bottom-[4.5rem] left-0 right-0 z-40 px-4 md:hidden animate-in slide-in-from-bottom-4 pointer-events-none">
                    <div className="bg-yellow-500/90 backdrop-blur-md text-white p-3 rounded-xl shadow-lg flex items-center justify-between pointer-events-auto mx-auto max-w-sm gap-3">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="p-1.5 bg-white/20 rounded-full flex-shrink-0">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <span className="text-xs font-medium truncate">Unsaved changes</span>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                                onClick={() => download()}
                                className="bg-white text-yellow-600 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm active:scale-95 transition-transform"
                            >
                                Export
                            </button>
                            <button
                                onClick={() => setIsMobileAlertVisible(false)}
                                className="p-1.5 hover:bg-white/20 rounded-full transition-colors active:bg-white/30"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Crop Overlay */}
            {isCropping && (
                <div className="absolute bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-50 animate-in fade-in slide-in-from-bottom-4 w-full max-w-sm px-4">
                    <div className="bg-background/80 backdrop-blur-md border border-border p-4 rounded-xl shadow-2xl flex items-center gap-3 w-full justify-between">
                        <span className="text-sm font-medium text-foreground px-2 hidden sm:block">
                            {cropType === 'canvas' ? 'Adjust canvas size' : 'Adjust image selection'}
                        </span>
                        <div className="flex items-center gap-2 ml-auto w-full sm:w-auto justify-end">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={cancelCrop}
                                className="gap-2"
                            >
                                <X className="w-4 h-4" />
                                Cancel
                            </Button>
                            <Button
                                size="sm"
                                onClick={performCrop}
                                className="gap-2 min-w-[130px]"
                            >
                                <Crop className="w-4 h-4" />
                                {cropType === 'canvas' ? 'Crop Canvas' : 'Crop Selection'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
