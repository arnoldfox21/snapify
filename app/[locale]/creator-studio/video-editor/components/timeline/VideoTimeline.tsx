'use client';

import React, { useState, useRef, useCallback, useMemo, useEffect, memo } from 'react';
import { motion } from 'framer-motion';
import {
    Play,
    Pause,
    SkipBack,
    SkipForward,
    Scissors,
    Volume2,
    MoreVertical,
    Plus,
    Trash2,
    Copy,
    Layers,
    Music,
    Type,
    Image,
    Check
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TimelineTrack, TimelineClip } from '../../hooks/useVideoEditor';

interface VideoTimelineProps {
    duration: number;
    currentTime: number;
    tracks: TimelineTrack[];
    onSeek: (time: number) => void;
    onClipSelect?: (clip: TimelineClip) => void;
    onClipDelete?: (clipId: string) => void;
    onClipMove?: (clipId: string, newStartTime: number) => void;
    onClipResize?: (clipId: string, newDuration: number) => void;
    onAddTrack?: (type: TimelineTrack['type']) => void;
    isPlaying?: boolean;
    onPlayPause?: () => void;
    selectedClipId?: string | null;
    onClipEdit?: (clipId: string) => void;
    onDeselect?: () => void;
}

const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const frames = Math.floor((seconds % 1) * 30);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}:${frames.toString().padStart(2, '0')}`;
};

const getTrackIcon = (type: TimelineTrack['type']) => {
    switch (type) {
        case 'video': return Layers;
        case 'audio': return Music;
        case 'text': return Type;
        case 'overlay': return Image;
        default: return Layers;
    }
};

const getTrackColor = (type: TimelineTrack['type']) => {
    switch (type) {
        case 'video': return 'from-red-500/80 to-orange-500/80';
        case 'audio': return 'from-purple-500/80 to-pink-500/80';
        case 'text': return 'from-blue-500/80 to-cyan-500/80';
        case 'overlay': return 'from-emerald-500/80 to-teal-500/80';
        default: return 'from-zinc-500/80 to-zinc-600/80';
    }
};

const ClipComponent = ({
    clip,
    trackType,
    pixelsPerSecond,
    onSelect,
    onDelete,
    onMove,
    onResize,
    isSelected
}: {
    clip: TimelineClip;
    trackType: TimelineTrack['type'];
    pixelsPerSecond: number;
    onSelect?: (clip: TimelineClip) => void;
    onDelete?: (clipId: string) => void;
    onMove?: (clipId: string, newStartTime: number) => void;
    onResize?: (clipId: string, newDuration: number) => void;
    isSelected?: boolean;
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [isResizing, setIsResizing] = useState<'start' | 'end' | null>(null);
    const clipRef = useRef<HTMLDivElement>(null);
    const dragStartX = useRef(0);
    const dragStartTime = useRef(0);
    const initialDuration = useRef(0);

    const handleMouseDown = useCallback((e: React.MouseEvent, action: 'move' | 'resize-start' | 'resize-end') => {
        e.stopPropagation();
        if (action === 'move') {
            setIsDragging(true);
            dragStartX.current = e.clientX;
            dragStartTime.current = clip.startTime;
        } else {
            setIsResizing(action === 'resize-start' ? 'start' : 'end');
            dragStartX.current = e.clientX;
            initialDuration.current = clip.duration;
        }
    }, [clip.startTime, clip.duration]);

    const handleMouseMove = useCallback((e: MouseEvent) => {
        if (isDragging) {
            const deltaX = e.clientX - dragStartX.current;
            const deltaTime = deltaX / pixelsPerSecond;
            onMove?.(clip.id, Math.max(0, dragStartTime.current + deltaTime));
        } else if (isResizing) {
            const deltaX = e.clientX - dragStartX.current;
            const deltaTime = isResizing === 'start' ? -deltaX : deltaX;
            onResize?.(clip.id, Math.max(0.1, initialDuration.current + deltaTime / pixelsPerSecond));
        }
    }, [isDragging, isResizing, pixelsPerSecond, onMove, onResize, clip.id]);

    const handleMouseUp = useCallback(() => {
        setIsDragging(false);
        setIsResizing(null);
    }, []);

    React.useEffect(() => {
        if (isDragging || isResizing) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            return () => {
                window.removeEventListener('mousemove', handleMouseMove);
                window.removeEventListener('mouseup', handleMouseUp);
            };
        }
    }, [isDragging, isResizing, handleMouseMove, handleMouseUp]);

    const left = clip.startTime * pixelsPerSecond;
    const width = clip.duration * pixelsPerSecond;

    return (
        <motion.div
            ref={clipRef}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={cn(
                "absolute rounded-lg overflow-hidden cursor-grab active:cursor-grabbing group",
                "border border-white/20 shadow-lg",
                isSelected && "ring-2 ring-white ring-offset-2 ring-offset-transparent"
            )}
            style={{
                left: `${left}px`,
                width: `${Math.max(width, 20)}px`,
                top: '4px',
                bottom: '4px',
            }}
            onClick={(e) => {
                e.stopPropagation();
                onSelect?.(clip);
            }}
            onMouseDown={(e) => handleMouseDown(e, 'move')}
        >
            {/* Clip Background */}
            <div className={cn(
                "absolute inset-0 bg-gradient-to-br",
                getTrackColor(trackType),
                clip.muted && "opacity-50"
            )} />

            {/* Clip Content */}
            <div className="relative h-full flex items-center px-2">
                <span className="text-xs font-medium text-white truncate drop-shadow-md">
                    {clip.name}
                </span>
            </div>

            {/* Resize Handles */}
            {/* Left Handle */}
            <div
                className={cn(
                    "absolute left-0 top-0 bottom-0 w-2.5 cursor-ew-resize z-20 flex items-center justify-center",
                    "transition-all duration-200",
                    isSelected
                        ? "bg-yellow-400 opacity-100"
                        : "bg-white/30 opacity-0 group-hover:opacity-100"
                )}
                onMouseDown={(e) => handleMouseDown(e, 'resize-start')}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="w-0.5 h-3 bg-black/20 rounded-full" />
            </div>

            {/* Right Handle */}
            <div
                className={cn(
                    "absolute right-0 top-0 bottom-0 w-2.5 cursor-ew-resize z-20 flex items-center justify-center",
                    "transition-all duration-200",
                    isSelected
                        ? "bg-yellow-400 opacity-100"
                        : "bg-white/30 opacity-0 group-hover:opacity-100"
                )}
                onMouseDown={(e) => handleMouseDown(e, 'resize-end')}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="w-0.5 h-3 bg-black/20 rounded-full" />
            </div>

            {/* Clip Actions */}
            <div className="absolute right-1 top-1/2 -translate-y-1/2 flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={(e) => { e.stopPropagation(); onDelete?.(clip.id); }}
                    className="p-1 bg-black/50 rounded hover:bg-red-500 transition-colors"
                >
                    <Trash2 size={12} className="text-white" />
                </button>
            </div>
        </motion.div>
    );
};

export const VideoTimeline: React.FC<VideoTimelineProps> = React.memo(({
    duration,
    currentTime,
    tracks,
    onSeek,
    onClipSelect,
    onClipDelete,
    onClipMove,
    onClipResize,
    onAddTrack,
    isPlaying,
    onPlayPause,
    selectedClipId,
    onClipEdit,
    onDeselect,
}) => {
    const [selectedClip, setSelectedClip] = useState<TimelineClip | null>(null);
    const [isDraggingPlayhead, setIsDraggingPlayhead] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const timelineRef = useRef<HTMLDivElement>(null);
    const playheadRef = useRef<HTMLDivElement>(null);

    // Detect mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const pixelsPerSecond = useMemo(() => {
        return isMobile ? 10 : 20; // Lower on mobile for compact view
    }, [isMobile]);

    const HEADER_WIDTH = isMobile ? 0 : 192; // 12rem = 192px

    const timelineWidth = useMemo(() => {
        return Math.max((duration * pixelsPerSecond) + HEADER_WIDTH, timelineRef.current?.offsetWidth || 0);
    }, [duration, pixelsPerSecond, HEADER_WIDTH]);

    const handleTimelineClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!timelineRef.current) return;
        const rect = timelineRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left - HEADER_WIDTH;
        const time = Math.max(0, Math.min(duration, x / pixelsPerSecond));
        onSeek(time);
    }, [duration, pixelsPerSecond, onSeek, HEADER_WIDTH]);

    const handleClipSelect = useCallback((clip: TimelineClip) => {
        setSelectedClip(clip);
        onClipSelect?.(clip);
    }, [onClipSelect]);

    const handleClipDelete = useCallback((clipId: string) => {
        if (selectedClip?.id === clipId) setSelectedClip(null);
        onClipDelete?.(clipId);
    }, [selectedClip, onClipDelete]);

    const timeMarkers = useMemo(() => {
        const markers: number[] = [];
        const interval = duration > 60 ? 10 : duration > 30 ? 5 : 1;
        for (let i = 0; i <= duration; i += interval) {
            markers.push(i);
        }
        return markers;
    }, [duration]);

    return (
        <div className={cn(
            "flex flex-col bg-card/95 backdrop-blur-xl border-t border-border",
            isMobile ? "h-full" : "h-full"
        )}>
            {/* Timeline Controls OR Contextual Actions */}
            <div className={cn(
                "flex items-center justify-between px-4 py-2 border-b border-border bg-card",
                selectedClipId ? "bg-muted/10" : ""
            )}>
                {selectedClipId ? (
                    /* Contextual Actions Header */
                    <div className="flex items-center justify-between w-full h-10">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => onClipEdit?.(selectedClipId)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                            >
                                <Type size={16} />
                                <span className="text-xs font-semibold">Edit</span>
                            </button>
                            <button
                                onClick={() => onClipDelete?.(selectedClipId)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
                            >
                                <Trash2 size={16} />
                                <span className="text-xs font-semibold">Delete</span>
                            </button>
                        </div>
                        <button
                            onClick={onDeselect}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500/20 transition-colors"
                        >
                            <Check size={16} strokeWidth={3} />
                            <span className="text-xs font-bold">Done</span>
                        </button>
                    </div>
                ) : (
                    /* Standard Controls */
                    <>
                        <div className="flex items-center gap-2">
                            {/* Play/Pause */}
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={onPlayPause}
                                className="p-2 rounded-lg bg-primary hover:bg-primary/90 transition-colors"
                            >
                                {isPlaying ? <Pause size={18} className="text-primary-foreground" /> : <Play size={18} className="text-primary-foreground ml-0.5" />}
                            </motion.button>

                            {/* Skip buttons */}
                            <div className="flex items-center gap-1">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => onSeek(Math.max(0, currentTime - 5))}
                                    className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                                >
                                    <SkipBack size={16} className="text-muted-foreground" />
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => onSeek(Math.min(duration, currentTime + 5))}
                                    className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                                >
                                    <SkipForward size={16} className="text-muted-foreground" />
                                </motion.button>
                            </div>

                            {/* Time Display */}
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/50 border border-border">
                                <span className="text-sm font-mono text-foreground">
                                    {formatTime(currentTime)}
                                </span>
                                <span className="text-sm text-muted-foreground">/</span>
                                <span className="text-sm font-mono text-muted-foreground">
                                    {formatTime(duration)}
                                </span>
                            </div>

                            {/* Zoom controls */}
                            <div className="hidden sm:flex items-center gap-1 ml-4">
                                <button className="p-1.5 rounded bg-muted hover:bg-muted/80 text-muted-foreground text-xs">−</button>
                                <span className="text-xs text-muted-foreground px-2">100%</span>
                                <button className="p-1.5 rounded bg-muted hover:bg-muted/80 text-muted-foreground text-xs">+</button>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            {/* Tools (Scissors etc) */}
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                                title="Split clip at playhead"
                            >
                                <Scissors size={16} className="text-muted-foreground" />
                            </motion.button>
                        </div>
                    </>
                )}
            </div>

            {/* Timeline Tracks */}
            <div className="flex-1 overflow-auto">
                <div ref={timelineRef} className="relative min-w-full">
                    {/* Time Ruler */}
                    <div
                        className="h-8 border-b border-border bg-card/50 relative cursor-pointer"
                        style={{ width: `${timelineWidth}px` }}
                        onClick={handleTimelineClick}
                    >
                        {timeMarkers.map((time) => (
                            <div
                                key={time}
                                className="absolute top-0 bottom-0 flex flex-col items-center"
                                style={{ left: `${(time * pixelsPerSecond) + HEADER_WIDTH}px` }}
                            >
                                <div className="h-2 w-px bg-border" />
                                <span className="text-[10px] text-muted-foreground font-mono mt-0.5">
                                    {formatTime(time)}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Playhead */}
                    <div
                        className="absolute top-0 bottom-0 w-px bg-primary z-30 pointer-events-none"
                        style={{ left: `${(currentTime * pixelsPerSecond) + HEADER_WIDTH}px` }}
                    >
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary rotate-45" />
                    </div>

                    {/* Tracks */}
                    <div
                        className="relative"
                        style={{ width: `${timelineWidth}px` }}
                        onClick={handleTimelineClick}
                    >
                        {tracks.map((track, trackIndex) => {
                            const TrackIcon = getTrackIcon(track.type);
                            return (
                                <div
                                    key={track.id}
                                    className={cn(
                                        "flex border-b border-border/50 group hover:bg-accent/5 transition-colors",
                                        isMobile ? "h-10" : "h-16"
                                    )}
                                >
                                    {/* Track Header */}
                                    <div className={cn(
                                        "flex-shrink-0 flex items-center gap-2 px-3 border-r border-border bg-card/50",
                                        isMobile ? "hidden" : "w-48"
                                    )}>
                                        <div className={cn(
                                            "p-1.5 rounded-lg bg-gradient-to-br",
                                            getTrackColor(track.type)
                                        )}>
                                            <TrackIcon size={14} className="text-white" />
                                        </div>
                                        <span className="text-sm font-medium text-foreground truncate">{track.name}</span>
                                        <div className="ml-auto flex gap-1">
                                            <button
                                                className={cn(
                                                    "p-1 rounded transition-colors",
                                                    track.locked ? "text-yellow-500" : "text-muted-foreground hover:text-foreground"
                                                )}
                                            >
                                                <Layers size={12} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Track Content */}
                                    <div className="flex-1 relative bg-muted/20">
                                        {/* Grid lines */}
                                        <div className="absolute inset-0 flex">
                                            {Array.from({ length: Math.ceil(duration) }).map((_, i) => (
                                                <div
                                                    key={i}
                                                    className="flex-1 border-r border-border/30"
                                                />
                                            ))}
                                        </div>

                                        {/* Clips */}
                                        {track.clips.map((clip) => (
                                            <ClipComponent
                                                key={clip.id}
                                                clip={clip}
                                                trackType={track.type}
                                                pixelsPerSecond={pixelsPerSecond}
                                                onSelect={handleClipSelect}
                                                onDelete={handleClipDelete}
                                                onMove={onClipMove}
                                                onResize={onClipResize}
                                                isSelected={selectedClip?.id === clip.id}
                                            />
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Add Track Button */}
            <div className="hidden md:flex items-center justify-center gap-2 p-3 border-t border-border bg-card">
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-medium">Add Track:</span>
                {(['video', 'audio', 'text', 'overlay'] as const).map((type) => {
                    const Icon = getTrackIcon(type);
                    return (
                        <motion.button
                            key={type}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onAddTrack?.(type)}
                            className={cn(
                                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium",
                                "bg-muted hover:bg-muted/80 transition-colors",
                                "border border-border"
                            )}
                        >
                            <Icon size={14} className={cn(
                                "text-transparent bg-clip-text bg-gradient-to-br",
                                getTrackColor(type)
                            )} />
                            <span className="text-foreground capitalize">{type}</span>
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
});
