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

export default function PhotoEditorPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { canvas, initCanvas, addImage, layers, activeObject, addText, addRectangle, addCircle, updateActiveObject, applyFilter, download, resizeCanvas, canvasSize, zoom, setZoom, moveUp, moveDown, deleteObject, addCrop, fitToImage } = useEditor();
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
                <div className="order-last md:order-first w-full md:w-20 h-16 md:h-auto border-t md:border-t-0 md:border-r border-border bg-card z-10 flex-shrink-0">
                    <Toolbar
                        onAddImage={addImage}
                        onAddText={addText}
                        onAddRectangle={addRectangle}
                        onAddCircle={addCircle}
                        onCrop={addCrop}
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
                            canvasSize={canvasSize}
                            onResize={resizeCanvas}
                            onFitToImage={fitToImage}
                            zoom={zoom}
                            onZoomChange={setZoom}
                            layers={layers}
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
                                canvasSize={canvasSize}
                                onResize={resizeCanvas}
                                onFitToImage={fitToImage}
                                zoom={zoom}
                                onZoomChange={setZoom}
                                layers={layers}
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
        </div>
    );
}
