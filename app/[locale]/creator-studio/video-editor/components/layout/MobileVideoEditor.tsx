import React, { useRef, useEffect, useState, useMemo } from "react";
import { type useVideoEditor, type TimelineTrack } from "../../hooks/useVideoEditor";
import { EditorCanvas } from "../../components/EditorCanvas";
import { VideoPreview } from "../../components/VideoPreview";
import { VideoTimeline } from "../../components/timeline/VideoTimeline";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Play, Layers, Palette, Type as TypeIcon, Sliders, ChevronRight, Crop, Pause, Music, Zap, Trash2, Check, Smile } from "lucide-react";
import { cn } from "@/lib/utils";


interface MobileVideoEditorProps {
    videoState: ReturnType<typeof useVideoEditor>;
    timelineTracks: TimelineTrack[];
    onExport: () => void;
}

// ... (existing helper function remain same)

export function MobileVideoEditor({ videoState, timelineTracks, onExport }: MobileVideoEditorProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [selectedTool, setSelectedTool] = useState<string>('playback');
    const [selectedTextId, setSelectedTextId] = useState<string | null>(null);
    const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
    const [mobilePanelTab, setMobilePanelTab] = useState<'filters' | 'text' | 'crop' | 'audio' | 'speed' | 'layers' | 'stickers'>('filters');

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
        setFilters,
        selectedFilterPreset,
        setFilterPreset,
        filterIntensity,
        setFilterIntensity,
        crop,
        updateCrop,
        resetCrop,
        handleClipMove,
        handleClipResize,
        addStickerLayer
    } = videoState;

    // Helper to open a specific tool panel
    const openTool = (tool: 'filters' | 'text' | 'crop' | 'audio' | 'speed' | 'layers' | 'stickers') => {
        setSelectedTool(tool);
        setMobilePanelTab(tool);
        setMobilePanelOpen(true);
    };

    return (
        <div className="flex flex-col h-[100dvh] w-full bg-background overflow-hidden relative transition-colors duration-300">
            {/* Top Bar - Floating with Gradient */}
            <div className="absolute top-0 left-0 right-0 z-30 p-4 flex items-center justify-between pointer-events-none bg-gradient-to-b from-black/80 to-transparent pb-12">
                <button
                    onClick={() => window.history.back()}
                    className="pointer-events-auto p-2.5 rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 active:scale-95 transition-transform"
                >
                    <ChevronRight className="rotate-180" size={22} />
                </button>

                <button
                    onClick={onExport}
                    className="pointer-events-auto px-5 py-2 rounded-full bg-primary/90 backdrop-blur-md text-white font-medium shadow-lg flex items-center gap-2 active:scale-95 transition-transform"
                >
                    <span className="text-sm font-bold">Export</span>
                    <Download size={16} strokeWidth={2.5} />
                </button>
            </div>

            {/* Main Preview Area */}
            <div className="flex-1 flex flex-col justify-center items-center overflow-hidden relative bg-muted/10 p-2" ref={containerRef}>
                <div
                    className="relative w-full max-h-full shadow-2xl bg-black transition-all duration-300 ease-in-out"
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
                            onUpdateLayer={updateTextLayer} // The hook's updateTextLayer is actually generic enough or we'll alias it
                            selectedLayerId={selectedTextId}
                            onSelectLayer={(id) => {
                                setSelectedTextId(id);
                                if (id && isPlaying) togglePlay();
                            }}
                            filters={filters}
                            onEmptyClick={togglePlay}
                            currentTime={currentTime}
                        />
                    </div>
                </div>

                {/* Play/Pause Overlay (Big Center Button) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {!isPlaying && (
                        <div className="w-16 h-16 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white/90 pointer-events-auto cursor-pointer border border-white/10" onClick={(e) => { e.stopPropagation(); togglePlay(); }}>
                            <Play size={32} fill="currentColor" className="ml-1" />
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Controls Area - Glassmorphism */}
            <div className="flex-shrink-0 z-20 bg-background/95 backdrop-blur-xl border-t border-border pb-safe transition-colors duration-300">
                {/* Time Scrubber / Mini Timeline */}
                <div className="h-40 relative w-full overflow-hidden border-b border-border bg-muted/30">
                    <VideoTimeline
                        duration={duration}
                        currentTime={currentTime}
                        tracks={timelineTracks}
                        onSeek={handleSeek}
                        onClipSelect={(clip) => {
                            if (clip.type === 'text') {
                                setSelectedTextId(clip.id);
                                // openTool('text');
                                if (isPlaying) togglePlay();
                            }
                        }}
                        onClipMove={handleClipMove}
                        onClipResize={handleClipResize}
                        isPlaying={isPlaying}
                        onPlayPause={togglePlay}
                        selectedClipId={selectedTextId}
                        onClipEdit={() => openTool('text')}
                        onClipDelete={(id) => {
                            deleteTextLayer(id);
                            if (id === selectedTextId) setSelectedTextId(null);
                        }}
                        onDeselect={() => setSelectedTextId(null)}
                    />
                </div>

                {/* Toolbar */}
                {/* Toolbar */}
                <div className="flex items-center justify-evenly p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] overflow-x-auto no-scrollbar bg-background/80 backdrop-blur-md">
                    <ToolButton icon={Palette} label="Filters" isActive={selectedTool === 'filters'} onClick={() => openTool('filters')} />
                    <ToolButton icon={TypeIcon} label="Text" isActive={selectedTool === 'text'} onClick={() => openTool('text')} />
                    <ToolButton icon={Smile} label="Stickers" isActive={selectedTool === 'stickers'} onClick={() => openTool('stickers')} />
                    <ToolButton icon={Crop} label="Crop" isActive={selectedTool === 'crop'} onClick={() => openTool('crop')} />
                    <ToolButton icon={Music} label="Audio" isActive={selectedTool === 'audio'} onClick={() => openTool('audio')} />
                    <ToolButton icon={Zap} label="Speed" isActive={selectedTool === 'speed'} onClick={() => openTool('speed')} />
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
                            className="fixed bottom-0 left-0 right-0 z-50 bg-card rounded-t-3xl border-t border-border max-h-[80vh] overflow-hidden flex flex-col shadow-2xl"
                        >
                            {/* Drag Handle */}
                            <div className="flex justify-center py-3 flex-shrink-0" onClick={() => setMobilePanelOpen(false)}>
                                <div className="w-12 h-1 bg-muted-foreground/20 rounded-full" />
                            </div>

                            <div className="flex-1 overflow-y-auto p-6 pb-safe">
                                {mobilePanelTab === 'filters' && (
                                    <MobileFilterPanel
                                        filters={filters}
                                        setFilter={setFilter}
                                        resetFilters={resetFilters}
                                        setFilters={setFilters}
                                        selectedFilterPreset={selectedFilterPreset}
                                        setFilterPreset={setFilterPreset}
                                        filterIntensity={filterIntensity}
                                        setFilterIntensity={setFilterIntensity}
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
                                {mobilePanelTab === 'stickers' && (
                                    <MobileStickerPanel
                                        addStickerLayer={addStickerLayer}
                                        videoDimensions={videoDimensions}
                                        onClose={() => setMobilePanelOpen(false)}
                                    />
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div >
    );
}

// Sub-components for cleaner file

function ToolButton({ icon: Icon, label, isActive, onClick }: { icon: any, label: string, isActive?: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex flex-col items-center gap-1.5 p-3 min-w-[70px] rounded-2xl transition-all active:scale-95 duration-200",
                isActive
                    ? "bg-primary/10 text-primary font-semibold shadow-sm ring-1 ring-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            )}
        >
            <Icon size={24} strokeWidth={isActive ? 2 : 1.5} />
            <span className="text-[11px] font-medium tracking-wide">{label}</span>
        </button>
    );
}

// --- Panels ---

function MobileFilterPanel({ filters, setFilter, resetFilters, setFilters, selectedFilterPreset, setFilterPreset, filterIntensity, setFilterIntensity, onClose }: any) {
    const presets = [
        { name: 'None', filters: { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0 } },
        { name: 'Vintage', filters: { brightness: 110, contrast: 90, saturation: 80, hue: 20, blur: 0, sepia: 40, grayscale: 0 } },
        { name: 'B&W', filters: { brightness: 100, contrast: 120, saturation: 0, hue: 0, blur: 0, sepia: 0, grayscale: 100 } },
        { name: 'Warm', filters: { brightness: 105, contrast: 100, saturation: 110, hue: 10, blur: 0, sepia: 20, grayscale: 0 } },
        { name: 'Cool', filters: { brightness: 100, contrast: 100, saturation: 90, hue: 200, blur: 0, sepia: 0, grayscale: 0 } },
        { name: 'Vivid', filters: { brightness: 105, contrast: 115, saturation: 140, hue: 0, blur: 0, sepia: 0, grayscale: 0 } },
    ];

    const handleIntensityChange = (value: number) => {
        setFilterIntensity(value);

        if (!selectedFilterPreset || selectedFilterPreset === 'None' || selectedFilterPreset === 'Custom') return;

        const preset = presets.find(p => p.name === selectedFilterPreset);
        if (!preset) return;

        const factor = value / 100;
        const newFilters: any = {};

        const interpolate = (start: number, end: number) => start + (end - start) * factor;
        const defaults = { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0 };

        (Object.keys(defaults) as any[]).forEach(key => {
            const start = (defaults as any)[key];
            const end = (preset.filters as any)[key];
            newFilters[key] = interpolate(start, end);
        });

        setFilters(newFilters);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-foreground">Filters</h3>
                <button onClick={resetFilters} className="text-xs font-medium text-primary">Reset</button>
            </div>

            <div className="grid grid-cols-3 gap-3">
                {presets.map((preset) => (
                    <button
                        key={preset.name}
                        onClick={() => {
                            setFilterPreset(preset.name);
                            setFilters(preset.filters);
                        }}
                        className={cn(
                            "py-3 px-2 rounded-xl border transition-colors text-xs font-medium",
                            selectedFilterPreset === preset.name
                                ? "bg-primary/20 border-primary text-primary"
                                : "bg-muted/50 border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                    >
                        {preset.name}
                    </button>
                ))}
            </div>

            {selectedFilterPreset && selectedFilterPreset !== 'None' && selectedFilterPreset !== 'Custom' && (
                <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Intensity</span>
                        <span>{Math.round(filterIntensity)}%</span>
                    </div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={filterIntensity}
                        onChange={(e) => handleIntensityChange(parseInt(e.target.value))}
                        className="w-full h-1.5 bg-muted rounded-full appearance-none accent-primary"
                    />
                </div>
            )}

            <div className="space-y-4 pt-4 border-t border-border">
                <h4 className="text-sm font-medium text-muted-foreground">Adjustments</h4>
                {[
                    { key: 'brightness', label: 'Brightness', min: 0, max: 200 },
                    { key: 'contrast', label: 'Contrast', min: 0, max: 200 },
                    { key: 'saturation', label: 'Saturation', min: 0, max: 200 },
                ].map((control) => (
                    <div key={control.key} className="space-y-2">
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{control.label}</span>
                            <span>{(filters as any)[control.key].toFixed(0)}%</span>
                        </div>
                        <input
                            type="range"
                            min={control.min}
                            max={control.max}
                            value={(filters as any)[control.key]}
                            onChange={(e) => setFilter(control.key, parseFloat(e.target.value))}
                            className="w-full h-1.5 bg-muted rounded-full appearance-none accent-primary"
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
                <h3 className="text-lg font-bold text-foreground">Crop & Pan</h3>
                <button onClick={resetCrop} className="text-xs font-medium text-primary">Reset</button>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-4">
                <button
                    onClick={() => updateCrop({ scaleX: 1, scaleY: 1, x: 0, y: 0 })}
                    className="py-2 rounded-lg bg-muted text-xs font-medium"
                >
                    Original
                </button>
                <button
                    onClick={() => updateCrop({ scaleX: 1.25, scaleY: 1.25, x: 0, y: 0 })}
                    className="py-2 rounded-lg bg-muted text-xs font-medium"
                >
                    1.25x
                </button>
                <button
                    onClick={() => updateCrop({ scaleX: 1.5, scaleY: 1.5, x: 0, y: 0 })}
                    className="py-2 rounded-lg bg-muted text-xs font-medium"
                >
                    1.5x
                </button>
                <button
                    onClick={() => updateCrop({ scaleX: 2, scaleY: 2, x: 0, y: 0 })}
                    className="py-2 rounded-lg bg-muted text-xs font-medium"
                >
                    2x
                </button>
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
            <h3 className="text-lg font-bold text-foreground mb-4">Add Text</h3>
            <div className="flex gap-2">
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter text..."
                    className="flex-1 bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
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
                    className="bg-primary text-primary-foreground font-bold px-6 rounded-xl shadow-lg shadow-primary/20"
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
            <h3 className="text-lg font-bold text-foreground mb-4">Audio</h3>

            <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-border">
                    <span className="text-sm font-medium text-foreground">Mute Video</span>
                    <button
                        onClick={toggleMute}
                        className={cn(
                            "w-12 h-7 rounded-full transition-colors relative",
                            isMuted ? "bg-primary" : "bg-muted-foreground/30"
                        )}
                    >
                        <div className={cn(
                            "absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm transition-all",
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
            <h3 className="text-lg font-bold text-foreground mb-4">Playback Speed</h3>

            <div className="grid grid-cols-3 gap-3">
                {speeds.map((speed) => (
                    <button
                        key={speed}
                        onClick={() => setPlaybackSpeed(speed)}
                        className={cn(
                            "py-4 rounded-xl font-medium transition-all border",
                            playbackSpeed === speed
                                ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 scale-105"
                                : "bg-muted/30 border-border text-muted-foreground hover:bg-muted hover:text-foreground"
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
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <Layers size={48} strokeWidth={1} className="mb-4 opacity-50" />
                <p>No layers added yet</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-bold text-foreground mb-4">Layers</h3>
            <div className="space-y-2">
                {textLayers.map((layer: any, index: number) => (
                    <div
                        key={layer.id}
                        onClick={() => setSelectedTextId(layer.id)}
                        className={cn(
                            "flex items-center justify-between p-4 rounded-xl border transition-all",
                            selectedTextId === layer.id
                                ? "bg-primary/10 border-primary text-primary"
                                : "bg-muted/30 border-transparent hover:bg-muted/50 hover:text-foreground text-muted-foreground"
                        )}
                    >
                        <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-mono">
                                {index + 1}
                            </span>
                            <span className="text-sm font-medium max-w-[150px] truncate">
                                {layer.text}
                            </span>
                        </div>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                deleteTextLayer(layer.id);
                            }}
                            className="p-2 -mr-2 hover:text-red-500 transition-colors"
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
            <div className="flex justify-between text-xs text-muted-foreground">
                <span>{label}</span>
                <span className="font-mono text-foreground">{displayValue}</span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-muted rounded-full appearance-none accent-primary"
            />
        </div>
    );
}

function MobileStickerPanel({ addStickerLayer, videoDimensions, onClose }: any) {
    const STICKERS = [
        '/images/stickers/cat_01.png',
        '/images/stickers/cat_02_angry.png',
        '/images/stickers/cat_03_stretch.png',
        '/images/stickers/cat_04_ball.png',
        '/images/stickers/cat_05_dizzy.png',
        '/images/stickers/cat_06_love.png',
        '/images/stickers/cat_07_writing.png',
        '/images/stickers/cat_08_hearteyes.png',
    ];

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-bold text-foreground mb-4">Add Sticker</h3>
            <div className="grid grid-cols-4 gap-3">
                {STICKERS.map((url, i) => (
                    <button
                        key={i}
                        onClick={() => {
                            addStickerLayer(url, {
                                x: videoDimensions.width / 2,
                                y: videoDimensions.height / 2,
                            });
                            onClose();
                        }}
                        className="aspect-square bg-muted/50 rounded-xl p-2 hover:bg-primary/20 hover:scale-105 transition-all flex items-center justify-center relative border border-transparent hover:border-primary"
                    >
                        <img src={url} alt="sticker" className="w-full h-full object-contain pointer-events-none" />
                    </button>
                ))}
            </div>
        </div>
    );
}
