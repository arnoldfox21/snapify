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
import { X, Crop } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditorLayout } from "./components/layout/EditorLayout";
import { EditorRightPanel } from "./components/panels/EditorRightPanel";
import { MobileNavigation } from "./components/layout/MobileNavigation";
import { MobileAddElements } from "./components/layout/MobileAddElements";
import { StickerPanel } from "./components/panels/StickerPanel";
import { WelcomeScreen } from "./components/layout/WelcomeScreen";
import { useTranslation } from "react-i18next";



export default function PhotoEditorClient() {
    const containerRef = useRef<HTMLDivElement>(null);
    const {
        canvas, initCanvas, addImage, layers, activeObject, addText, addRectangle,
        addCircle, addSticker, updateActiveObject, applyFilter, applyPreset,
        download, resizeCanvas, canvasSize, zoom, setZoom, moveUp, moveDown,
        deleteObject, addCrop, fitToImage, isCropping, performCrop, cancelCrop,
        cropType, isGlobalFilterMode, setIsGlobalFilterMode, isDirty, scaleObject
    } = useEditor();

    const { undo, redo, canUndo, canRedo } = useHistory(canvas);

    const [isExportOpen, setIsExportOpen] = useState(false);
    const [isMobileAlertVisible, setIsMobileAlertVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [activeMobileSheet, setActiveMobileSheet] = useState<'layers' | 'properties' | 'add' | 'stickers' | null>(null);
    const [hasStarted, setHasStarted] = useState(false);


    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = '';
        };
    }, []);

    // Show welcome screen if no layers AND user hasn't started an action
    // We check layers.length === 0 as a proxy for "empty canvas"
    // hasStarted ensures we don't show it if user just deleted everything manually but wants to stay
    const showWelcome = !hasStarted && layers.length === 0;

    const handleStartEmpty = () => {
        setHasStarted(true);
    };

    const handleAddImage = (file: File) => {
        addImage(file);
        setHasStarted(true);
    };

    // Show mobile alert when dirty state changes to true
    useEffect(() => {
        if (isDirty) {
            setIsMobileAlertVisible(true);
        }
    }, [isDirty]);

    // Initialize canvas
    useEffect(() => {
        if (containerRef.current && !canvas) {
            initCanvas(containerRef.current);
        }
    }, [canvas, initCanvas]);

    // Initial fit to screen when canvas is ready
    useEffect(() => {
        if (canvas) {
            const timer = setTimeout(() => {
                const width = containerRef.current?.clientWidth || 800;
                const height = containerRef.current?.clientHeight || 600;
                resizeCanvas(width, height);
                setIsLoading(false);
            }, 100);

            // Add Resize Listener for responsiveness
            const handleResize = () => {
                const width = containerRef.current?.clientWidth || 800;
                const height = containerRef.current?.clientHeight || 600;
                resizeCanvas(width, height);
            };

            window.addEventListener('resize', handleResize);

            return () => {
                clearTimeout(timer);
                window.removeEventListener('resize', handleResize);
            };
        }
    }, [canvas, resizeCanvas]);

    const closeMobileSheet = () => setActiveMobileSheet(null);

    const stickersNode = (
        <StickerPanel onAddSticker={(url) => {
            addSticker(url);
            closeMobileSheet();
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

    const mobileBottomNode = (
        <MobileNavigation
            onToggleLayers={() => setActiveMobileSheet(activeMobileSheet === 'layers' ? null : 'layers')}
            onToggleProperties={() => setActiveMobileSheet(activeMobileSheet === 'properties' ? null : 'properties')}
            onAdd={() => setActiveMobileSheet(activeMobileSheet === 'add' ? null : 'add')}
            activeTab={activeMobileSheet === 'layers' ? 'layers' : (activeMobileSheet === 'properties' ? 'properties' : (activeMobileSheet === 'add' ? 'add' : null))}
        />
    );

    const { t } = useTranslation();

    return (
        <>
            {showWelcome && !isLoading && (
                <WelcomeScreen
                    onUpload={handleAddImage}
                    onStartEmpty={handleStartEmpty}
                />
            )}

            <EditorLayout
                header={headerNode}
                toolbar={!showWelcome ? toolbarNode : null}
                canvas={
                    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center">
                        {isLoading && (
                            <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
                                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                                <p className="mt-4 text-sm font-medium text-muted-foreground">{t('photo-editor:loading')}</p>
                            </div>
                        )}
                        <CanvasArea
                            zoom={zoom}
                            onZoomChange={setZoom}
                            activeObject={activeObject}
                            onPinchObject={scaleObject}
                        />
                    </div>
                }
                propertiesStats={!showWelcome ? rightPanelNode : null}
                bottomBar={!showWelcome ? mobileBottomNode : null}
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
                    <SheetHeader className="p-4 pb-0"><SheetTitle>{t('photo-editor:mobile.layers')}</SheetTitle></SheetHeader>
                    <div className="flex-1 overflow-y-auto p-4 pt-2">
                        {layersNode}
                    </div>
                </SheetContent>
            </Sheet>

            <Sheet open={activeMobileSheet === 'properties'} onOpenChange={(open) => !open && closeMobileSheet()}>
                <SheetContent side="bottom" className="h-[60vh] flex flex-col p-0">
                    <SheetHeader className="p-4 pb-0"><SheetTitle>{t('photo-editor:mobile.properties')}</SheetTitle></SheetHeader>
                    <div className="flex-1 overflow-y-auto p-4 pt-2">
                        {propertiesNode}
                    </div>
                </SheetContent>
            </Sheet>

            <Sheet open={activeMobileSheet === 'stickers'} onOpenChange={(open) => !open && closeMobileSheet()}>
                <SheetContent side="bottom" className="h-[50vh] flex flex-col p-0">
                    <SheetHeader className="p-4 pb-0"><SheetTitle>{t('photo-editor:toolbar.stickers')}</SheetTitle></SheetHeader>
                    <div className="flex-1 overflow-y-auto p-4 pt-2">
                        {stickersNode}
                    </div>
                </SheetContent>
            </Sheet>

            <Sheet open={activeMobileSheet === 'add'} onOpenChange={(open) => !open && closeMobileSheet()}>
                <SheetContent side="bottom" className="h-auto max-h-[85vh] flex flex-col p-4">
                    <SheetHeader className="mb-4">
                        <SheetTitle>{t('photo-editor:mobile.add_elements')}</SheetTitle>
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
                            <span className="text-xs font-medium truncate">{t('photo-editor:unsaved_changes')}</span>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                                onClick={() => download()}
                                className="bg-white text-yellow-600 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm active:scale-95 transition-transform"
                            >
                                {t('photo-editor:header.export')}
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
                            {cropType === 'canvas' ? t('photo-editor:crop.adjust_canvas') : t('photo-editor:crop.adjust_selection')}
                        </span>
                        <div className="flex items-center gap-2 ml-auto w-full sm:w-auto justify-end">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={cancelCrop}
                                className="gap-2"
                            >
                                <X className="w-4 h-4" />
                                {t('photo-editor:crop.cancel')}
                            </Button>
                            <Button
                                size="sm"
                                onClick={performCrop}
                                className="gap-2 min-w-[130px]"
                            >
                                <Crop className="w-4 h-4" />
                                {cropType === 'canvas' ? t('photo-editor:crop.canvas') : t('photo-editor:crop.selection')}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
