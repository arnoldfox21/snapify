import React, { useRef, useEffect, useState, useMemo, useCallback } from "react";
import { type useVideoEditor, type TimelineTrack } from "../../hooks/useVideoEditor";
import { EditorCanvas } from "../../components/EditorCanvas";
import { VideoPreview } from "../../components/VideoPreview";
import { VideoHeader } from "../../components/layout/VideoHeader";
import { VideoToolbar } from "../../components/layout/VideoToolbar";
import { VideoTimeline } from "../../components/timeline/VideoTimeline";
import { VideoPropertiesPanel } from "../../components/properties/VideoPropertiesPanel";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Type as TypeIcon, Trash2, Check } from "lucide-react";

interface DesktopVideoEditorProps {
    videoState: ReturnType<typeof useVideoEditor>;
    timelineTracks: TimelineTrack[];
    onExport: () => void;
}

export function DesktopVideoEditor({ videoState, timelineTracks, onExport }: DesktopVideoEditorProps) {
    const { t } = useTranslation();
    const containerRef = useRef<HTMLDivElement>(null);
    const [selectedTool, setSelectedTool] = useState<string>('playback');
    const [selectedTextId, setSelectedTextId] = useState<string | null>(null);
    const [showTimeline, setShowTimeline] = useState(true);
    const [canvasScale, setCanvasScale] = useState(1);

    const {
        videoUrl,
        isPlaying,
        togglePlay,
        isMuted,
        toggleMute,
        currentTime,
        duration,
        handleTimeUpdate,
        handleLoadedMetadata,
        videoDimensions,
        handleVideoRef,
        handleSeek,
        volume,
        setVolume,
        playbackSpeed,
        setPlaybackSpeed,
        textLayers,
        addTextLayer,
        updateTextLayer,
        deleteTextLayer,
        addStickerLayer,
        filters,
        setFilter,
        resetFilters,
        handleClipMove,
        handleClipResize,
        crop,
        updateCrop,
        resetCrop,
        handleFileChange // Needed for toolbar upload button
    } = videoState;

    const handleToolSelect = useCallback((tool: string) => {
        setSelectedTool(tool);
    }, []);

    // Monitor container size for canvas scaling
    useEffect(() => {
        if (!containerRef.current || !videoDimensions.width || !videoDimensions.height) return;

        const updateScale = () => {
            if (!containerRef.current) return;
            const container = containerRef.current.querySelector('.relative.shadow-2xl');
            if (container) {
                const { clientWidth, clientHeight } = container;
                const scale = clientWidth / videoDimensions.width;
                setCanvasScale(scale);
            }
        };

        const observer = new ResizeObserver(updateScale);
        observer.observe(containerRef.current);
        setTimeout(updateScale, 100);

        return () => observer.disconnect();
    }, [videoDimensions]);

    const handleAddTrack = useCallback((type: TimelineTrack['type']) => {
        console.log('Add track:', type);
    }, []);

    // Handle keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setSelectedTextId(null);
            }
            if ((e.key === 'Delete' || e.key === 'Backspace') && selectedTextId) {
                deleteTextLayer(selectedTextId);
                setSelectedTextId(null);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedTextId, deleteTextLayer]);

    // Handle initial tool mapping for desktop properties panel
    const activePropertiesTab = useMemo(() => {
        switch (selectedTool) {
            case 'text': return 'text';
            case 'layers': return 'layers';
            case 'stickers': return 'stickers';
            case 'crop': return 'crop';
            case 'filters':
            case 'adjustments':
            case 'effects':
                return 'filters';
            default:
                return 'filters';
        }
    }, [selectedTool]);

    return (
        <div className="flex flex-col h-full w-full bg-background overflow-hidden">
            {/* Header */}
            <VideoHeader
                onExport={onExport}
                title={t('common:tool_details.video_editor.title', 'Video Editor')}
            />

            <div className="flex-1 flex overflow-hidden">
                {/* Left Toolbar */}
                <div className="w-64 flex-shrink-0 h-full min-h-0">
                    <VideoToolbar
                        onUpload={handleFileChange}
                        isPlaying={isPlaying}
                        onTogglePlay={togglePlay}
                        isMuted={isMuted}
                        onToggleMute={toggleMute}
                        volume={volume}
                        onVolumeChange={setVolume}
                        playbackSpeed={playbackSpeed}
                        onPlaybackSpeedChange={setPlaybackSpeed}
                        onToolSelect={handleToolSelect}
                        selectedTool={selectedTool}
                    />
                </div>

                {/* Center - Canvas Area */}
                <div className="flex-1 flex flex-col overflow-hidden bg-muted/30">
                    <div
                        ref={containerRef}
                        className="flex-1 flex items-center justify-center p-4 overflow-hidden relative"
                    >
                        <div
                            className="relative shadow-2xl overflow-hidden max-h-full border border-border rounded-lg bg-black"
                            style={{
                                aspectRatio: videoDimensions.width && videoDimensions.height
                                    ? `${videoDimensions.width} / ${videoDimensions.height}`
                                    : '16/9'
                            }}
                        >
                            <VideoPreview
                                src={videoUrl || ''}
                                isPlaying={isPlaying}
                                isMuted={isMuted}
                                onTimeUpdate={handleTimeUpdate}
                                onLoadedMetadata={handleLoadedMetadata}
                                videoRef={handleVideoRef}
                                playbackSpeed={playbackSpeed}
                                filters={filters}
                                crop={crop}
                            />

                            <div className="absolute inset-0 pointer-events-auto">
                                <EditorCanvas
                                    width={videoDimensions.width}
                                    height={videoDimensions.height}
                                    layers={videoState.layers}
                                    layerOrder={videoState.layerOrder}
                                    onUpdateLayer={updateTextLayer}
                                    selectedLayerId={selectedTextId}
                                    onSelectLayer={(id) => {
                                        setSelectedTextId(id);
                                        if (id && isPlaying) togglePlay();
                                    }}
                                    filters={filters}
                                    scale={canvasScale}
                                    currentTime={currentTime}
                                />
                            </div>

                            <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-sm border border-white/10">
                                <span className="text-sm font-mono text-white">
                                    {Math.floor(currentTime / 60).toString().padStart(2, '0')}:{Math.floor(currentTime % 60).toString().padStart(2, '0')}:{Math.floor((currentTime % 1) * 30).toString().padStart(2, '0')}
                                </span>
                            </div>
                        </div>
                    </div>


                    {/* Timeline */}
                    <AnimatePresence>
                        {showTimeline && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: '16rem', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="h-64 border-t border-border flex-shrink-0"
                            >
                                <VideoTimeline
                                    duration={duration}
                                    currentTime={currentTime}
                                    tracks={timelineTracks}
                                    onSeek={handleSeek}
                                    onClipSelect={(clip) => {
                                        if (clip.type === 'text') {
                                            setSelectedTextId(clip.id);
                                            setSelectedTool('text');
                                            if (isPlaying) togglePlay();
                                        }
                                    }}
                                    onClipDelete={(clipId) => {
                                        if (clipId === selectedTextId) {
                                            setSelectedTextId(null);
                                        }
                                        deleteTextLayer(clipId);
                                    }}
                                    onAddTrack={handleAddTrack}
                                    isPlaying={isPlaying}
                                    onPlayPause={togglePlay}
                                    onClipMove={handleClipMove}
                                    onClipResize={handleClipResize}
                                    selectedClipId={selectedTextId}
                                    onClipEdit={() => setSelectedTool('text')}
                                    onDeselect={() => setSelectedTextId(null)}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Right Properties Panel */}
                <div className="w-80 flex-shrink-0 h-full min-h-0">
                    <VideoPropertiesPanel
                        selectedTool={activePropertiesTab}
                        filters={filters}
                        onFilterChange={setFilter}
                        onResetFilters={resetFilters}
                        setFilters={videoState.setFilters}
                        selectedFilterPreset={videoState.selectedFilterPreset}
                        setFilterPreset={videoState.setFilterPreset}
                        filterIntensity={videoState.filterIntensity}
                        setFilterIntensity={videoState.setFilterIntensity}
                        textLayers={textLayers}
                        onAddTextLayer={addTextLayer}
                        onUpdateTextLayer={updateTextLayer}
                        onDeleteTextLayer={(id) => {
                            deleteTextLayer(id);
                            if (id === selectedTextId) setSelectedTextId(null);
                        }}
                        onAddStickerLayer={addStickerLayer}
                        videoDimensions={videoDimensions}
                        crop={crop}
                        onUpdateCrop={updateCrop}
                        onResetCrop={resetCrop}
                    />
                </div>
            </div>
        </div>
    );
}
