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
import { MobileFilterEditor } from "./components/layout/MobileFilterEditor";
import { MobileAddEditor } from "./components/layout/MobileAddEditor";
import { MobileLayerEditor } from "./components/layout/MobileLayerEditor";
import { MobileAdjustEditor } from "./components/layout/MobileAdjustEditor";
import { MobileCropEditor } from "./components/layout/MobileCropEditor";
import { MobileStickerEditor } from "./components/layout/MobileStickerEditor";
import { DesktopCropPanel } from "./components/panels/DesktopCropPanel";
import { useTranslation } from "react-i18next";



export default function PhotoEditorClient() {
    const containerRef = useRef<HTMLDivElement>(null);
    const {
        canvas, initCanvas, addImage, layers, activeObject, addText, addRectangle,
        addCircle, addSticker, updateActiveObject, applyFilter, applyPreset,
        download, resizeCanvas, canvasSize, zoom, setZoom, moveUp, moveDown,
        deleteObject, addCrop, fitToImage, isCropping, performCrop, cancelCrop,
        cropType, isGlobalFilterMode, setIsGlobalFilterMode, isDirty, scaleObject,
        canvasBackgroundColor, setBackgroundColor, centerActiveObject
    } = useEditor();

    const { undo, redo, canUndo, canRedo } = useHistory(canvas);

    const [isExportOpen, setIsExportOpen] = useState(false);

    const [isLoading, setIsLoading] = useState(true);
    const [activeMobileSheet, setActiveMobileSheet] = useState<'layers' | 'properties' | 'add' | 'stickers' | 'background' | 'filter-editor' | null>(null);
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
            // @ts-ignore
            onCenter={centerActiveObject}
            hasActiveObject={!!activeObject}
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
            canvasBackgroundColor={canvasBackgroundColor}
            onSetBackgroundColor={setBackgroundColor}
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

    const rightPanelNode = isCropping ? (
        <DesktopCropPanel
            onCancel={cancelCrop}
            onApply={performCrop}
            cropType={cropType === 'object' ? 'selection' : 'canvas'}
        />
    ) : (
        <EditorRightPanel
            properties={propertiesNode}
            layers={layersNode}
        />
    );

    const mobileBottomNode = (() => {
        if (activeMobileSheet === 'filter-editor') {
            return (
                <MobileFilterEditor
                    isOpen={true}
                    onClose={() => setActiveMobileSheet(null)}
                    onApply={() => setActiveMobileSheet(null)}
                    activeObject={activeObject}
                    onUpdate={updateActiveObject}
                    onApplyFilter={applyFilter}
                    onApplyPreset={applyPreset}
                    isGlobalFilterMode={isGlobalFilterMode}
                />
            );
        }
        if (activeMobileSheet === 'add') {
            return (
                <MobileAddEditor
                    isOpen={true}
                    onClose={() => setActiveMobileSheet(null)}
                    onAddImage={addImage}
                    onAddText={addText}
                    onAddRectangle={addRectangle}
                    onAddCircle={addCircle}
                    onCrop={addCrop}
                    onToggleStickers={() => setActiveMobileSheet('stickers')}
                />
            );
        }
        if (activeMobileSheet === 'layers') {
            return (
                <MobileLayerEditor
                    isOpen={true}
                    onClose={() => setActiveMobileSheet(null)}
                    layers={layers}
                    activeObject={activeObject}
                    // @ts-ignore
                    onMoveUp={() => activeObject && moveUp(activeObject)}
                    // @ts-ignore
                    onMoveDown={() => activeObject && moveDown(activeObject)}
                    // @ts-ignore
                    onDelete={() => activeObject && deleteObject(activeObject)}
                />
            );
        }
        if (activeMobileSheet === 'properties') {
            return (
                <MobileAdjustEditor
                    isOpen={true}
                    onClose={() => setActiveMobileSheet(null)}
                    activeObject={activeObject}
                    onUpdate={updateActiveObject}
                    canvasBackgroundColor={canvasBackgroundColor || undefined}
                    onSetBackgroundColor={setBackgroundColor}
                />
            );
        }

        return (
            <MobileNavigation
                onToggleLayers={() => setActiveMobileSheet('layers')}
                onToggleProperties={() => setActiveMobileSheet('properties')}
                onAdd={() => setActiveMobileSheet('add')}
                onCrop={addCrop}
                onFilter={() => {
                    setActiveMobileSheet('filter-editor');
                    if (!activeObject) setIsGlobalFilterMode(true);
                }}
                // Active tab is handled by the ephemeral nature of the sheets replacing this nav
                activeTab={null}
                isCropping={isCropping}
                isGlobalFilterMode={isGlobalFilterMode}
            />
        );
    })();

    const { t } = useTranslation();

    return (
        <>
            {showWelcome && (
                <WelcomeScreen
                    onUpload={handleAddImage}
                    onStartEmpty={handleStartEmpty}
                />
            )}

            <EditorLayout
                header={headerNode}
                toolbar={!showWelcome ? toolbarNode : null}
                canvas={
                    <div ref={containerRef} className="relative w-full h-full flex items-start md:items-center justify-center">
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
                            // @ts-ignore
                            onPinchObject={scaleObject}
                            canvasBackgroundColor={canvasBackgroundColor}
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

            {/* Mobile Sheets - Stickers Only */}
            <MobileStickerEditor
                isOpen={activeMobileSheet === 'stickers'}
                onClose={() => setActiveMobileSheet(null)}
                // @ts-ignore
                onAddSticker={addSticker}
            />



            {/* Crop Overlay */}
            <div className="md:hidden">
                <MobileCropEditor
                    isOpen={isCropping}
                    onCancel={cancelCrop}
                    onApply={performCrop}
                    cropType={cropType === 'object' ? 'selection' : 'canvas'}
                />
            </div>
        </>
    );
}
