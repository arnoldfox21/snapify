import React, { useRef, useEffect, useState, useMemo } from "react";
import { type useVideoEditor, type TimelineTrack } from "../../hooks/useVideoEditor";
import { EditorCanvas } from "../../components/EditorCanvas";
import { VideoPreview } from "../../components/VideoPreview";
import { VideoTimeline } from "../../components/timeline/VideoTimeline";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Play, Layers, Palette, Type as TypeIcon, Sliders, ChevronRight, Crop, Pause, Music, Zap, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileVideoEditorProps {
    videoState: ReturnType<typeof useVideoEditor>;
    timelineTracks: TimelineTrack[];
    onExport: () => void;
}

export function MobileVideoEditor({ videoState, timelineTracks, onExport }: MobileVideoEditorProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [selectedTool, setSelectedTool] = useState<string>('playback');
    const [selectedTextId, setSelectedTextId] = useState<string | null>(null);
    const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
    const [mobilePanelTab, setMobilePanelTab] = useState<'filters' | 'text' | 'crop' | 'audio' | 'speed' | 'layers'>('filters');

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
        playbackSpeed,
        setPlaybackSpeed,
        volume,
        setVolume,
        textLayers,
        addTextLayer,
        updateTextLayer,
        deleteTextLayer,
        filters,
        setFilter,
        resetFilters,
        crop,
        updateCrop,
        resetCrop,
        handleClipMove,
        handleClipResize
    } = videoState;

    // Helper to open a specific tool panel
    const openTool = (tool: 'filters' | 'text' | 'crop' | 'audio' | 'speed' | 'layers') => {
        setSelectedTool(tool);
        setMobilePanelTab(tool);
        setMobilePanelOpen(true);
    };

    return (
        <div className="flex flex-col h-full w-full bg-black overflow-hidden relative">
            {/* Top Bar - Floating Glass */}
            <div className="absolute top-0 left-0 right-0 z-20 p-4 flex items-center justify-between pointer-events-none">
                <button
                    onClick={() => window.history.back()}
                    className="pointer-events-auto p-2 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10"
                >
                    <ChevronRight className="rotate-180" size={20} />
                </button>

                <button
                    onClick={onExport}
                    className="pointer-events-auto px-4 py-2 rounded-full bg-primary/90 backdrop-blur-md text-white font-medium shadow-lg flex items-center gap-2"
                >
                    <span>Export</span>
                    <Download size={16} />
                </button>
            </div>

            {/* Main Preview Area */}
            <div className="flex-1 flex items-center justify-center overflow-hidden relative" ref={containerRef}>
                <div
                    className="relative w-full max-h-full aspect-video shadow-2xl"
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
                            textLayers={textLayers}
                            onUpdateTextLayer={updateTextLayer}
                            selectedTextId={selectedTextId}
                            onSelectText={setSelectedTextId}
                            filters={filters}
                        />
                    </div>
                </div>

                {/* Play/Pause Overlay (Big Center Button) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {!isPlaying && (
                        <div className="w-16 h-16 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/80 pointer-events-auto cursor-pointer" onClick={togglePlay}>
                            <Play size={32} fill="currentColor" />
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Controls Area - Glassmorphism */}
            <div className="flex-shrink-0 z-20 bg-black/80 backdrop-blur-xl border-t border-white/10 pb-safe">
                {/* Time Scrubber / Mini Timeline */}
                <div className="h-16 relative w-full overflow-hidden border-b border-white/5">
                    <VideoTimeline
                        duration={duration}
                        currentTime={currentTime}
                        tracks={timelineTracks}
                        onSeek={handleSeek}
                        onClipSelect={(clip) => {
                            if (clip.type === 'text') {
                                setSelectedTextId(clip.id);
                                openTool('text');
                            }
                        }}
                        onClipDelete={(clipId) => deleteTextLayer(clipId)}
                        isPlaying={isPlaying}
                        onPlayPause={togglePlay}
                    />
                </div>

                {/* Toolbar */}
                <div className="flex items-center gap-2 p-4 overflow-x-auto no-scrollbar">
                    <ToolButton icon={Palette} label="Filters" isActive={selectedTool === 'filters'} onClick={() => openTool('filters')} />
                    <ToolButton icon={TypeIcon} label="Text" isActive={selectedTool === 'text'} onClick={() => openTool('text')} />
                    <ToolButton icon={Crop} label="Crop" isActive={selectedTool === 'crop'} onClick={() => openTool('crop')} />
                    <ToolButton icon={Music} label="Audio" isActive={selectedTool === 'audio'} onClick={() => openTool('audio')} />
                    <ToolButton icon={Zap} label="Speed" isActive={selectedTool === 'speed'} onClick={() => openTool('speed')} />
                    <ToolButton icon={Layers} label="Layers" isActive={selectedTool === 'layers'} onClick={() => openTool('layers')} />
                    <div className="w-4" /> {/* Spacer */}
                </div>
            </div>

            {/* Bottom Sheet Panel */}
            <AnimatePresence>
                {mobilePanelOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobilePanelOpen(false)}
                            className="fixed inset-0 bg-black/60 z-40 backdrop-blur-[2px]"
                        />
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="fixed bottom-0 left-0 right-0 z-50 bg-[#1a1a1a] rounded-t-3xl border-t border-white/10 max-h-[80vh] overflow-hidden flex flex-col shadow-2xl"
                        >
                            {/* Drag Handle */}
                            <div className="flex justify-center py-3 flex-shrink-0" onClick={() => setMobilePanelOpen(false)}>
                                <div className="w-12 h-1 bg-white/20 rounded-full" />
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 pb-safe">
                                {mobilePanelTab === 'filters' && (
                                    <MobileFilterPanel
                                        filters={filters}
                                        setFilter={setFilter}
                                        resetFilters={resetFilters}
                                        onClose={() => setMobilePanelOpen(false)}
                                    />
                                )}
                                {mobilePanelTab === 'text' && (
                                    <MobileTextPanel
                                        textLayers={textLayers}
                                        selectedTextId={selectedTextId}
                                        setSelectedTextId={setSelectedTextId}
                                        addTextLayer={addTextLayer}
                                        deleteTextLayer={deleteTextLayer}
                                        videoDimensions={videoDimensions}
                                        onClose={() => setMobilePanelOpen(false)}
                                    />
                                )}
                                {mobilePanelTab === 'crop' && (
                                    <MobileCropPanel
                                        crop={crop}
                                        updateCrop={updateCrop}
                                        resetCrop={resetCrop}
                                        onClose={() => setMobilePanelOpen(false)}
                                    />
                                )}
                                {mobilePanelTab === 'audio' && (
                                    <MobileAudioPanel
                                        volume={volume}
                                        setVolume={setVolume}
                                        isMuted={isMuted}
                                        toggleMute={toggleMute}
                                    />
                                )}
                                {mobilePanelTab === 'speed' && (
                                    <MobileSpeedPanel
                                        playbackSpeed={playbackSpeed}
                                        setPlaybackSpeed={setPlaybackSpeed}
                                    />
                                )}
                                {mobilePanelTab === 'layers' && (
                                    <MobileLayersPanel
                                        textLayers={textLayers}
                                        selectedTextId={selectedTextId}
                                        setSelectedTextId={setSelectedTextId}
                                        deleteTextLayer={deleteTextLayer}
                                    />
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}

// Sub-components for cleaner file

function ToolButton({ icon: Icon, label, isActive, onClick }: { icon: any, label: string, isActive?: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex flex-col items-center gap-1.5 p-3 min-w-[70px] rounded-2xl transition-all active:scale-95",
                isActive ? "bg-white/10 text-primary-400" : "text-zinc-400 hover:text-white"
            )}
        >
            <Icon size={22} strokeWidth={1.5} />
            <span className="text-[10px] font-medium tracking-wide">{label}</span>
        </button>
    );
}

// --- Panels ---

function MobileFilterPanel({ filters, setFilter, resetFilters, onClose }: any) {
    const presets = [
        { name: 'None', filters: { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0 } },
        { name: 'Vintage', filters: { brightness: 110, contrast: 90, saturation: 80, hue: 20, blur: 0, sepia: 40, grayscale: 0 } },
        { name: 'B&W', filters: { brightness: 100, contrast: 120, saturation: 0, hue: 0, blur: 0, sepia: 0, grayscale: 100 } },
        { name: 'Warm', filters: { brightness: 105, contrast: 100, saturation: 110, hue: 10, blur: 0, sepia: 20, grayscale: 0 } },
        { name: 'Cool', filters: { brightness: 100, contrast: 100, saturation: 90, hue: 200, blur: 0, sepia: 0, grayscale: 0 } },
        { name: 'Vivid', filters: { brightness: 105, contrast: 115, saturation: 140, hue: 0, blur: 0, sepia: 0, grayscale: 0 } },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-white">Filters</h3>
                <button onClick={resetFilters} className="text-xs font-medium text-primary-400">Reset</button>
            </div>

            <div className="grid grid-cols-3 gap-3">
                {presets.map((preset) => (
                    <button
                        key={preset.name}
                        onClick={() => {
                            Object.entries(preset.filters).forEach(([key, value]) => {
                                setFilter(key, value);
                            });
                        }}
                        className="py-3 px-2 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 text-xs font-medium text-zinc-300 transition-colors"
                    >
                        {preset.name}
                    </button>
                ))}
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
                <h4 className="text-sm font-medium text-zinc-400">Adjustments</h4>
                {[
                    { key: 'brightness', label: 'Brightness', min: 0, max: 200 },
                    { key: 'contrast', label: 'Contrast', min: 0, max: 200 },
                    { key: 'saturation', label: 'Saturation', min: 0, max: 200 },
                ].map((control) => (
                    <div key={control.key} className="space-y-2">
                        <div className="flex justify-between text-xs text-zinc-400">
                            <span>{control.label}</span>
                            <span>{filters[control.key]}%</span>
                        </div>
                        <input
                            type="range"
                            min={control.min}
                            max={control.max}
                            value={filters[control.key]}
                            onChange={(e) => setFilter(control.key, parseFloat(e.target.value))}
                            className="w-full h-1.5 bg-white/10 rounded-full appearance-none accent-primary-500"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}

function MobileCropPanel({ crop, updateCrop, resetCrop }: any) {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-white">Crop & Pan</h3>
                <button onClick={resetCrop} className="text-xs font-medium text-primary-400">Reset</button>
            </div>

            <div className="space-y-5">
                <ControlSlider
                    label="Zoom Scale"
                    value={crop.scaleX}
                    displayValue={`${crop.scaleX.toFixed(2)}x`}
                    min={1} max={3} step={0.01}
                    onChange={(val: number) => updateCrop({ scaleX: val, scaleY: val })}
                />
                <ControlSlider
                    label="Horizontal (X)"
                    value={crop.x}
                    displayValue={`${Math.round(crop.x)}px`}
                    min={-50} max={50}
                    onChange={(val: number) => updateCrop({ x: val })}
                />
                <ControlSlider
                    label="Vertical (Y)"
                    value={crop.y}
                    displayValue={`${Math.round(crop.y)}px`}
                    min={-50} max={50}
                    onChange={(val: number) => updateCrop({ y: val })}
                />
            </div>
        </div>
    )
}

function MobileTextPanel({ addTextLayer, videoDimensions, onClose }: any) {
    const [text, setText] = useState("");

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-bold text-white mb-4">Add Text</h3>
            <div className="flex gap-2">
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter text..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary-500"
                />
                <button
                    onClick={() => {
                        if (text) {
                            addTextLayer({
                                text,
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
                            setText("");
                            onClose();
                        }
                    }}
                    className="bg-primary-600 text-white font-bold px-6 rounded-xl"
                >
                    Add
                </button>
            </div>
        </div>
    )
}

function MobileAudioPanel({ volume, setVolume, isMuted, toggleMute }: any) {
    return (
        <div className="space-y-6">
            <h3 className="text-lg font-bold text-white mb-4">Audio</h3>

            <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                    <span className="text-sm font-medium text-zinc-200">Mute Video</span>
                    <button
                        onClick={toggleMute}
                        className={cn(
                            "w-12 h-7 rounded-full transition-colors relative",
                            isMuted ? "bg-primary-500" : "bg-zinc-700"
                        )}
                    >
                        <div className={cn(
                            "absolute top-1 w-5 h-5 rounded-full bg-white transition-all",
                            isMuted ? "left-6" : "left-1"
                        )} />
                    </button>
                </div>

                <ControlSlider
                    label="Volume"
                    value={isMuted ? 0 : volume}
                    displayValue={`${Math.round(volume * 100)}%`}
                    min={0} max={1} step={0.05}
                    onChange={(val: number) => setVolume(val)}
                />
            </div>
        </div>
    );
}

function MobileSpeedPanel({ playbackSpeed, setPlaybackSpeed }: any) {
    const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];

    return (
        <div className="space-y-6">
            <h3 className="text-lg font-bold text-white mb-4">Playback Speed</h3>

            <div className="grid grid-cols-3 gap-3">
                {speeds.map((speed) => (
                    <button
                        key={speed}
                        onClick={() => setPlaybackSpeed(speed)}
                        className={cn(
                            "py-4 rounded-xl font-medium transition-all",
                            playbackSpeed === speed
                                ? "bg-primary-600 text-white shadow-lg scale-105"
                                : "bg-white/5 text-zinc-400 hover:bg-white/10"
                        )}
                    >
                        {speed}x
                    </button>
                ))}
            </div>
        </div>
    );
}

function MobileLayersPanel({ textLayers, selectedTextId, setSelectedTextId, deleteTextLayer }: any) {
    if (textLayers.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-zinc-500">
                <Layers size={48} strokeWidth={1} className="mb-4 opacity-50" />
                <p>No layers added yet</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-bold text-white mb-4">Layers</h3>
            <div className="space-y-2">
                {textLayers.map((layer: any, index: number) => (
                    <div
                        key={layer.id}
                        onClick={() => setSelectedTextId(layer.id)}
                        className={cn(
                            "flex items-center justify-between p-4 rounded-xl border transition-all",
                            selectedTextId === layer.id
                                ? "bg-primary-500/20 border-primary-500/50"
                                : "bg-white/5 border-transparent hover:bg-white/10"
                        )}
                    >
                        <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-mono text-zinc-400">
                                {index + 1}
                            </span>
                            <span className="text-sm font-medium text-white max-w-[150px] truncate">
                                {layer.text}
                            </span>
                        </div>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                deleteTextLayer(layer.id);
                            }}
                            className="p-2 -mr-2 text-zinc-500 hover:text-red-400 transition-colors"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ControlSlider({ label, value, displayValue, min, max, step = 1, onChange }: any) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between text-xs text-zinc-400">
                <span>{label}</span>
                <span className="font-mono text-zinc-500">{displayValue}</span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-full appearance-none accent-primary-500"
            />
        </div>
    );
}
