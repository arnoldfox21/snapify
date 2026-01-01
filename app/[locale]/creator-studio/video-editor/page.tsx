"use client";

import React, { useRef, useEffect, useState, useCallback, useMemo } from "react";
import { useVideoEditor, TimelineTrack } from "./hooks/useVideoEditor";
import { EditorCanvas } from "./components/EditorCanvas";
import { VideoPreview } from "./components/VideoPreview";
import { VideoHeader } from "./components/layout/VideoHeader";
import { VideoToolbar } from "./components/layout/VideoToolbar";
import { VideoTimeline } from "./components/timeline/VideoTimeline";
import { VideoPropertiesPanel } from "./components/properties/VideoPropertiesPanel";
import { VideoWelcomeScreen } from "./components/layout/VideoWelcomeScreen";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { X, Download, Play, Layers, Palette, Type as TypeIcon, Sliders, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function VideoEditorPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [selectedTool, setSelectedTool] = useState<string>('playback');
    const [selectedTextId, setSelectedTextId] = useState<string | null>(null);
    const [showTimeline, setShowTimeline] = useState(true);
    const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
    const [mobilePanelTab, setMobilePanelTab] = useState<'filters' | 'text'>('filters');

    const {
        videoUrl,
        handleFileChange,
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
        filters,
        setFilter,
        resetFilters,
    } = useVideoEditor();

    const { t } = useTranslation();

    // Create initial timeline tracks when video is loaded
    const timelineTracks = useMemo<TimelineTrack[]>(() => {
        if (!videoUrl) return [];

        const tracks: TimelineTrack[] = [
            {
                id: 'main-video',
                type: 'video',
                name: 'Main Video',
                clips: [
                    {
                        id: 'video-main',
                        type: 'video',
                        name: 'Video Track',
                        startTime: 0,
                        duration: duration || 0,
                        color: '#ef4444',
                    }
                ],
            }
        ];

        textLayers.forEach((layer, index) => {
            tracks.push({
                id: `text-${layer.id}`,
                type: 'text',
                name: `Text ${index + 1}`,
                clips: [
                    {
                        id: layer.id,
                        type: 'text',
                        name: layer.text,
                        startTime: layer.startTime,
                        duration: layer.endTime - layer.startTime,
                    }
                ],
            });
        });

        return tracks;
    }, [videoUrl, duration, textLayers]);

    const handleExport = useCallback(() => {
        if (typeof window !== 'undefined') {
            alert("Export functionality coming soon! This will use FFmpeg to render your video with all effects and overlays.");
        }
    }, []);

    const handleToolSelect = useCallback((tool: string) => {
        setSelectedTool(tool);
        setMobilePanelOpen(true);
        if (tool === 'filters' || tool === 'adjustments') {
            setMobilePanelTab('filters');
        } else if (tool === 'text') {
            setMobilePanelTab('text');
        }
    }, []);

    const handleAddTrack = useCallback((type: TimelineTrack['type']) => {
        console.log('Add track:', type);
    }, []);

    // Handle keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setSelectedTextId(null);
                setMobilePanelOpen(false);
            }
            if ((e.key === 'Delete' || e.key === 'Backspace') && selectedTextId) {
                deleteTextLayer(selectedTextId);
                setSelectedTextId(null);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedTextId, deleteTextLayer]);

    // Apply filters to video element
    useEffect(() => {
        const video = containerRef.current?.querySelector('video');
        if (video) {
            video.style.filter = `
                brightness(${filters.brightness}%)
                contrast(${filters.contrast}%)
                saturate(${filters.saturation}%)
                hue-rotate(${filters.hue}deg)
                blur(${filters.blur}px)
                sepia(${filters.sepia}%)
                grayscale(${filters.grayscale}%)
            `.trim();
        }
    }, [filters]);

    return (
        <>
            {/* Welcome Screen - Shown when no video is loaded */}
            <AnimatePresence mode="wait">
                {!videoUrl && (
                    <VideoWelcomeScreen key="welcome" onUpload={handleFileChange} />
                )}
            </AnimatePresence>

            {/* Main Editor - Shown when video is loaded */}
            {videoUrl && (
                <motion.div
                    key="editor"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col h-full w-full bg-background overflow-hidden"
                >
                    {/* Header */}
                    <VideoHeader
                        onExport={handleExport}
                        title={t('common:tool_details.video_editor.title', 'Video Editor')}
                    />

                    {/* Desktop Layout */}
                    <div className="hidden md:flex flex-1 overflow-hidden">
                        {/* Left Toolbar */}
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

                        {/* Center - Canvas Area */}
                        <div className="flex-1 flex flex-col overflow-hidden bg-muted/30">
                            <div
                                ref={containerRef}
                                className="flex-1 flex items-center justify-center p-4 overflow-hidden relative"
                            >
                                <div className="relative shadow-2xl overflow-hidden aspect-video max-h-full border border-border rounded-lg bg-black">
                                    <VideoPreview
                                        src={videoUrl}
                                        isPlaying={isPlaying}
                                        isMuted={isMuted}
                                        onTimeUpdate={handleTimeUpdate}
                                        onLoadedMetadata={handleLoadedMetadata}
                                        videoRef={handleVideoRef}
                                        playbackSpeed={playbackSpeed}
                                    />

                                    <div className="absolute inset-0 pointer-events-auto">
                                        <EditorCanvas
                                            width={videoDimensions.width}
                                            height={videoDimensions.height}
                                            textLayers={textLayers}
                                            onUpdateTextLayer={updateTextLayer}
                                            selectedTextId={selectedTextId}
                                            onSelectText={setSelectedTextId}
                                            filters={filters}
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
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="h-64 border-t border-border"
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
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Right Properties Panel */}
                        <VideoPropertiesPanel
                            selectedTool={selectedTool}
                            filters={filters}
                            onFilterChange={setFilter}
                            onResetFilters={resetFilters}
                            textLayers={textLayers}
                            onAddTextLayer={addTextLayer}
                            onUpdateTextLayer={updateTextLayer}
                            onDeleteTextLayer={(id) => {
                                deleteTextLayer(id);
                                if (id === selectedTextId) setSelectedTextId(null);
                            }}
                            videoDimensions={videoDimensions}
                        />
                    </div>

                    {/* Mobile Layout */}
                    <div className="md:hidden flex flex-col flex-1 overflow-hidden">
                        {/* Video Preview Area */}
                        <div
                            ref={containerRef}
                            className="flex-1 flex items-center justify-center p-2 overflow-hidden relative bg-black"
                        >
                            <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
                                <VideoPreview
                                    src={videoUrl}
                                    isPlaying={isPlaying}
                                    isMuted={isMuted}
                                    onTimeUpdate={handleTimeUpdate}
                                    onLoadedMetadata={handleLoadedMetadata}
                                    videoRef={handleVideoRef}
                                    playbackSpeed={playbackSpeed}
                                />

                                <div className="absolute inset-0 pointer-events-auto">
                                    <EditorCanvas
                                        width={videoDimensions.width}
                                        height={videoDimensions.height}
                                        textLayers={textLayers}
                                        onUpdateTextLayer={updateTextLayer}
                                        selectedTextId={selectedTextId}
                                        onSelectText={setSelectedTextId}
                                        filters={filters}
                                    />
                                </div>

                                {/* Timecode Overlay */}
                                <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-black/70 backdrop-blur-sm border border-white/10">
                                    <span className="text-xs font-mono text-white">
                                        {Math.floor(currentTime / 60).toString().padStart(2, '0')}:{Math.floor(currentTime % 60).toString().padStart(2, '0')}:{Math.floor((currentTime % 1) * 30).toString().padStart(2, '0')}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Mini Timeline */}
                        <div className="h-16 bg-card border-t border-border px-2">
                            <VideoTimeline
                                duration={duration}
                                currentTime={currentTime}
                                tracks={timelineTracks}
                                onSeek={handleSeek}
                                onClipSelect={(clip) => {
                                    if (clip.type === 'text') {
                                        setSelectedTextId(clip.id);
                                        setSelectedTool('text');
                                        setMobilePanelTab('text');
                                        setMobilePanelOpen(true);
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
                            />
                        </div>

                        {/* Mobile Bottom Toolbar */}
                        <div className="bg-card border-t border-border px-2 py-3">
                            <div className="flex items-center justify-around">
                                {/* Playback Controls */}
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={togglePlay}
                                        className="p-3 rounded-full bg-primary text-primary-foreground"
                                    >
                                        {isPlaying ? <X size={20} /> : <Play size={20} className="ml-0.5" />}
                                    </button>
                                </div>

                                {/* Tool Buttons */}
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => {
                                            setSelectedTool('filters');
                                            setMobilePanelTab('filters');
                                            setMobilePanelOpen(true);
                                        }}
                                        className={cn(
                                            "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
                                            selectedTool === 'filters' ? 'bg-primary/20 text-primary' : 'text-muted-foreground'
                                        )}
                                    >
                                        <Palette size={20} />
                                        <span className="text-[10px] font-medium">Filters</span>
                                    </button>

                                    <button
                                        onClick={() => {
                                            setSelectedTool('text');
                                            setMobilePanelTab('text');
                                            setMobilePanelOpen(true);
                                        }}
                                        className={cn(
                                            "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
                                            selectedTool === 'text' ? 'bg-primary/20 text-primary' : 'text-muted-foreground'
                                        )}
                                    >
                                        <TypeIcon size={20} />
                                        <span className="text-[10px] font-medium">Text</span>
                                    </button>

                                    <button
                                        onClick={() => {
                                            setSelectedTool('trim');
                                        }}
                                        className={cn(
                                            "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
                                            selectedTool === 'trim' ? 'bg-primary/20 text-primary' : 'text-muted-foreground'
                                        )}
                                    >
                                        <Sliders size={20} />
                                        <span className="text-[10px] font-medium">Trim</span>
                                    </button>
                                </div>

                                {/* Export */}
                                <button
                                    onClick={handleExport}
                                    className="p-3 rounded-full bg-primary text-primary-foreground"
                                >
                                    <Download size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Mobile Bottom Panel/Sheet */}
                        <AnimatePresence>
                            {mobilePanelOpen && (
                                <>
                                    {/* Backdrop */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onClick={() => setMobilePanelOpen(false)}
                                        className="fixed inset-0 bg-black/50 z-50 md:hidden"
                                    />

                                    {/* Panel */}
                                    <motion.div
                                        initial={{ y: '100%' }}
                                        animate={{ y: 0 }}
                                        exit={{ y: '100%' }}
                                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                                        className="fixed bottom-0 left-0 right-0 bg-card rounded-t-3xl border-t border-border z-50 md:hidden max-h-[70vh] overflow-hidden"
                                    >
                                        {/* Handle */}
                                        <div className="flex justify-center py-3" onClick={() => setMobilePanelOpen(false)}>
                                            <div className="w-12 h-1.5 bg-muted rounded-full" />
                                        </div>

                                        {/* Content */}
                                        <div className="overflow-y-auto px-4 pb-6 max-h-[calc(70vh-40px)]">
                                            {/* Filters Tab */}
                                            {mobilePanelTab === 'filters' && (
                                                <div className="space-y-4">
                                                    <div className="flex items-center justify-between">
                                                        <h3 className="text-lg font-bold text-foreground">Filters & Effects</h3>
                                                        <button
                                                            onClick={() => setMobilePanelOpen(false)}
                                                            className="p-2 rounded-full bg-muted hover:bg-muted/80"
                                                        >
                                                            <X size={18} className="text-foreground" />
                                                        </button>
                                                    </div>

                                                    {/* Presets */}
                                                    <div>
                                                        <p className="text-sm font-medium text-muted-foreground mb-2">Presets</p>
                                                        <div className="grid grid-cols-3 gap-2">
                                                            {[
                                                                { name: 'None', filters: { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0 } },
                                                                { name: 'Vintage', filters: { brightness: 110, contrast: 90, saturation: 80, hue: 20, blur: 0, sepia: 40, grayscale: 0 } },
                                                                { name: 'B&W', filters: { brightness: 100, contrast: 120, saturation: 0, hue: 0, blur: 0, sepia: 0, grayscale: 100 } },
                                                                { name: 'Warm', filters: { brightness: 105, contrast: 100, saturation: 110, hue: 10, blur: 0, sepia: 20, grayscale: 0 } },
                                                                { name: 'Cool', filters: { brightness: 100, contrast: 100, saturation: 90, hue: 200, blur: 0, sepia: 0, grayscale: 0 } },
                                                                { name: 'Vivid', filters: { brightness: 105, contrast: 115, saturation: 140, hue: 0, blur: 0, sepia: 0, grayscale: 0 } },
                                                            ].map((preset) => (
                                                                <button
                                                                    key={preset.name}
                                                                    onClick={() => {
                                                                        Object.entries(preset.filters).forEach(([key, value]) => {
                                                                            setFilter(key as keyof typeof filters, value);
                                                                        });
                                                                    }}
                                                                    className="p-3 rounded-lg bg-muted hover:bg-muted/80 text-sm font-medium text-foreground transition-colors"
                                                                >
                                                                    {preset.name}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Adjustments */}
                                                    <div>
                                                        <p className="text-sm font-medium text-muted-foreground mb-3">Adjustments</p>
                                                        <div className="space-y-4">
                                                            {[
                                                                { key: 'brightness' as const, label: 'Brightness', min: 0, max: 200, unit: '%' },
                                                                { key: 'contrast' as const, label: 'Contrast', min: 0, max: 200, unit: '%' },
                                                                { key: 'saturation' as const, label: 'Saturation', min: 0, max: 200, unit: '%' },
                                                                { key: 'blur' as const, label: 'Blur', min: 0, max: 20, unit: 'px' },
                                                            ].map((control) => (
                                                                <div key={control.key} className="space-y-2">
                                                                    <div className="flex items-center justify-between">
                                                                        <label className="text-sm text-foreground">{control.label}</label>
                                                                        <span className="text-sm font-mono text-muted-foreground">
                                                                            {filters[control.key]}{control.unit}
                                                                        </span>
                                                                    </div>
                                                                    <input
                                                                        type="range"
                                                                        min={control.min}
                                                                        max={control.max}
                                                                        value={filters[control.key]}
                                                                        onChange={(e) => setFilter(control.key, parseFloat(e.target.value))}
                                                                        className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
                                                                    />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    <button
                                                        onClick={resetFilters}
                                                        className="w-full py-3 rounded-lg bg-muted hover:bg-muted/80 text-sm font-medium text-foreground"
                                                    >
                                                        Reset All
                                                    </button>
                                                </div>
                                            )}

                                            {/* Text Tab */}
                                            {mobilePanelTab === 'text' && (
                                                <div className="space-y-4">
                                                    <div className="flex items-center justify-between">
                                                        <h3 className="text-lg font-bold text-foreground">Add Text</h3>
                                                        <button
                                                            onClick={() => setMobilePanelOpen(false)}
                                                            className="p-2 rounded-full bg-muted hover:bg-muted/80"
                                                        >
                                                            <X size={18} className="text-foreground" />
                                                        </button>
                                                    </div>

                                                    {/* Add New Text */}
                                                    <div className="space-y-3">
                                                        <input
                                                            type="text"
                                                            placeholder="Enter text..."
                                                            className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                                                            id="mobile-text-input"
                                                        />
                                                        <button
                                                            onClick={() => {
                                                                const input = document.getElementById('mobile-text-input') as HTMLInputElement;
                                                                if (input?.value) {
                                                                    const id = addTextLayer({
                                                                        text: input.value,
                                                                        x: videoDimensions.width / 2,
                                                                        y: videoDimensions.height / 2,
                                                                        fontSize: 48,
                                                                        color: '#ffffff',
                                                                        fontFamily: 'Arial',
                                                                        fontWeight: 'bold',
                                                                        opacity: 1,
                                                                        rotation: 0,
                                                                        startTime: 0,
                                                                        endTime: 5,
                                                                    });
                                                                    setSelectedTextId(id);
                                                                    input.value = '';
                                                                }
                                                            }}
                                                            className="w-full py-3 rounded-lg bg-primary text-primary-foreground text-sm font-bold"
                                                        >
                                                            Add Text
                                                        </button>
                                                    </div>

                                                    {/* Text Layers */}
                                                    {textLayers.length > 0 && (
                                                        <div>
                                                            <p className="text-sm font-medium text-muted-foreground mb-2">Text Layers ({textLayers.length})</p>
                                                            <div className="space-y-2">
                                                                {textLayers.map((layer) => (
                                                                    <div
                                                                        key={layer.id}
                                                                        className={cn(
                                                                            "flex items-center justify-between p-3 rounded-lg",
                                                                            selectedTextId === layer.id ? 'bg-primary/20 border border-primary/30' : 'bg-muted/50'
                                                                        )}
                                                                    >
                                                                        <span className="text-sm text-foreground">{layer.text}</span>
                                                                        <div className="flex items-center gap-2">
                                                                            <button
                                                                                onClick={() => setSelectedTextId(layer.id)}
                                                                                className={cn(
                                                                                    "p-2 rounded-lg",
                                                                                    selectedTextId === layer.id ? 'bg-primary text-primary-foreground' : 'bg-background'
                                                                                )}
                                                                            >
                                                                                <Sliders size={16} />
                                                                            </button>
                                                                            <button
                                                                                onClick={() => {
                                                                                    deleteTextLayer(layer.id);
                                                                                    if (selectedTextId === layer.id) setSelectedTextId(null);
                                                                                }}
                                                                                className="p-2 rounded-lg bg-destructive text-destructive-foreground"
                                                                            >
                                                                                <X size={16} />
                                                                            </button>
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                </>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>
            )}
        </>
    );
}
