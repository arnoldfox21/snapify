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

export default function PhotoEditorPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { canvas, initCanvas, addImage, layers, activeObject, addText, addRectangle, addCircle, updateActiveObject, applyFilter, applyPreset, download, resizeCanvas, canvasSize, zoom, setZoom, moveUp, moveDown, deleteObject, addCrop, fitToImage, isCropping, performCrop, cancelCrop, cropType, isGlobalFilterMode, setIsGlobalFilterMode } = useEditor();
    const { undo, redo, canUndo, canRedo } = useHistory(canvas);
    const [isMobilePanelOpen, setIsMobilePanelOpen] = useState(false);
    const [isExportOpen, setIsExportOpen] = useState(false);

    useEffect(() => {
        if (containerRef.current && !canvas) {
            initCanvas(containerRef.current);
        }
    }, [canvas]);

    return (
        <div className="flex flex-col h-[calc(100vh-64px)] md:h-[calc(100vh-64px)] sm:h-[calc(100dvh-64px)] bg-background text-foreground overflow-hidden mb-24 md:mb-0">
            <Header
                onDownload={() => setIsExportOpen(true)}
                onUndo={undo}
                onRedo={redo}
                canUndo={canUndo}
                canRedo={canRedo}
                onOpenMobilePanel={() => setIsMobilePanelOpen(true)}
            />

            <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
                {/* Toolbar */}
                <div className="order-first w-full md:w-20 h-16 md:h-auto border-b md:border-b-0 md:border-r border-border bg-card z-10 flex-shrink-0">
                    <Toolbar
                        onAddImage={addImage}
                        onAddText={addText}
                        onAddRectangle={addRectangle}
                        onAddCircle={addCircle}
                        onCrop={addCrop}
                        onToggleFilters={() => setIsGlobalFilterMode(!isGlobalFilterMode)}
                        activeType={activeObject?.type}
                        isCropping={isCropping}
                        isGlobalFilterMode={isGlobalFilterMode}
                    />
                </div>

                {/* Canvas Area */}
                <CanvasArea containerRef={containerRef} zoom={zoom} />

                {/* Properties Panel & Layers - Desktop */}
                <div className="hidden md:flex w-80 border-l border-border bg-card flex-col">
                    <div className="flex-1 overflow-y-auto border-b border-border">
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
                    </div>
                    <div className="h-1/3 min-h-[200px] overflow-y-auto bg-muted/10">
                        <LayersPanel
                            layers={layers}
                            activeObject={activeObject}
                            onMoveUp={moveUp}
                            onMoveDown={moveDown}
                            onDelete={deleteObject}
                        />
                    </div>
                </div>

                {/* Mobile Sheet */}
                <Sheet open={isMobilePanelOpen} onOpenChange={setIsMobilePanelOpen}>
                    <SheetContent side="right" className="w-[300px] sm:w-[340px] p-0 flex flex-col">
                        <SheetHeader className="px-4 py-2 border-b border-border">
                            <SheetTitle>Editor Controls</SheetTitle>
                        </SheetHeader>
                        <div className="flex-1 overflow-y-auto border-b border-border">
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
                        </div>
                        <div className="h-1/3 min-h-[200px] overflow-y-auto bg-muted/10">
                            <LayersPanel
                                layers={layers}
                                activeObject={activeObject}
                                onMoveUp={moveUp}
                                onMoveDown={moveDown}
                                onDelete={deleteObject}
                            />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            <ExportDialog
                open={isExportOpen}
                onOpenChange={setIsExportOpen}
                onExport={download}
                canvasSize={canvasSize}
            />
            {/* Crop Overlay */}
            {isCropping && (
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-50 animate-in fade-in slide-in-from-bottom-4 w-full max-w-sm px-4">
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
        </div>
    );
}
