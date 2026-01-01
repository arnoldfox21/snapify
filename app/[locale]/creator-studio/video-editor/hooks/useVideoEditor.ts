import { useState, useRef, useEffect, useCallback } from 'react';

export interface TimelineTrack {
    id: string;
    type: 'video' | 'audio' | 'text' | 'overlay';
    name: string;
    clips: TimelineClip[];
    locked?: boolean;
    visible?: boolean;
}

export interface TimelineClip {
    id: string;
    type: 'video' | 'audio' | 'text' | 'image';
    name: string;
    startTime: number;
    duration: number;
    color?: string;
    thumbnail?: string;
    muted?: boolean;
}

export interface VideoEditorState {
    videoSrc: string | null;
    videoFile: File | null;
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    videoDimensions: { width: number; height: number };
    playbackSpeed: number;
    volume: number;
    trimStart: number;
    trimEnd: number;
}

export interface TextLayer {
    id: string;
    text: string;
    x: number;
    y: number;
    fontSize: number;
    color: string;
    fontFamily: string;
    fontWeight: string;
    opacity: number;
    rotation: number;
    startTime: number;
    endTime: number;
}

export interface FilterSettings {
    brightness: number;
    contrast: number;
    saturation: number;
    hue: number;
    blur: number;
    sepia: number;
    grayscale: number;
}

export const useVideoEditor = () => {
    const [state, setState] = useState<VideoEditorState & {
        isMuted: boolean;
        selectedClip: TimelineClip | null;
        textLayers: TextLayer[];
        filters: FilterSettings;
    }>({
        videoSrc: null,
        videoFile: null,
        isPlaying: false,
        isMuted: false,
        currentTime: 0,
        duration: 0,
        videoDimensions: { width: 0, height: 0 },
        playbackSpeed: 1,
        volume: 1,
        trimStart: 0,
        trimEnd: 0,
        selectedClip: null,
        textLayers: [],
        filters: {
            brightness: 100,
            contrast: 100,
            saturation: 100,
            hue: 0,
            blur: 0,
            sepia: 0,
            grayscale: 0,
        },
    });

    const videoRef = useRef<HTMLVideoElement>(null);
    const animationFrameRef = useRef<number | undefined>(undefined);

    const handleFileChange = useCallback((file: File) => {
        const url = URL.createObjectURL(file);
        setState(prev => ({
            ...prev,
            videoSrc: url,
            videoFile: file,
            currentTime: 0,
            isPlaying: false,
            trimEnd: 0,
        }));
    }, []);

    const togglePlay = useCallback(() => {
        if (!videoRef.current) return;
        if (state.isPlaying) {
            videoRef.current.pause();
        } else {
            videoRef.current.play();
        }
        setState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
    }, [state.isPlaying]);

    const toggleMute = useCallback(() => {
        if (!videoRef.current) return;
        const newMutedState = !state.isMuted;
        videoRef.current.muted = newMutedState;
        setState(prev => ({ ...prev, isMuted: newMutedState }));
    }, [state.isMuted]);

    const handleTimeUpdate = useCallback(() => {
        if (!videoRef.current) return;
        setState(prev => ({ ...prev, currentTime: videoRef.current!.currentTime }));
    }, []);

    const handleLoadedMetadata = useCallback(() => {
        if (!videoRef.current) return;
        setState(prev => ({
            ...prev,
            duration: videoRef.current!.duration,
            trimEnd: videoRef.current!.duration,
            videoDimensions: {
                width: videoRef.current!.videoWidth,
                height: videoRef.current!.videoHeight,
            },
        }));
    }, []);

    const handleSeek = useCallback((time: number) => {
        if (!videoRef.current) return;
        videoRef.current.currentTime = time;
        setState(prev => ({ ...prev, currentTime: time }));
    }, []);

    const setPlaybackSpeed = useCallback((speed: number) => {
        if (!videoRef.current) return;
        videoRef.current.playbackRate = speed;
        setState(prev => ({ ...prev, playbackSpeed: speed }));
    }, []);

    const setVolume = useCallback((volume: number) => {
        if (!videoRef.current) return;
        videoRef.current.volume = volume;
        setState(prev => ({ ...prev, volume }));
    }, []);

    const setTrimStart = useCallback((time: number) => {
        setState(prev => ({ ...prev, trimStart: time }));
    }, []);

    const setTrimEnd = useCallback((time: number) => {
        setState(prev => ({ ...prev, trimEnd: time }));
    }, []);

    // Text layer functions
    const addTextLayer = useCallback((textLayer: Omit<TextLayer, 'id'>) => {
        const newLayer: TextLayer = {
            ...textLayer,
            id: `text-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        };
        setState(prev => ({ ...prev, textLayers: [...prev.textLayers, newLayer] }));
        return newLayer.id;
    }, []);

    const updateTextLayer = useCallback((id: string, updates: Partial<TextLayer>) => {
        setState(prev => ({
            ...prev,
            textLayers: prev.textLayers.map(layer =>
                layer.id === id ? { ...layer, ...updates } : layer
            ),
        }));
    }, []);

    const deleteTextLayer = useCallback((id: string) => {
        setState(prev => ({
            ...prev,
            textLayers: prev.textLayers.filter(layer => layer.id !== id),
        }));
    }, []);

    // Filter functions
    const setFilter = useCallback((filterName: keyof FilterSettings, value: number) => {
        setState(prev => ({
            ...prev,
            filters: { ...prev.filters, [filterName]: value },
        }));
    }, []);

    const resetFilters = useCallback(() => {
        setState(prev => ({
            ...prev,
            filters: {
                brightness: 100,
                contrast: 100,
                saturation: 100,
                hue: 0,
                blur: 0,
                sepia: 0,
                grayscale: 0,
            },
        }));
    }, []);

    // Timeline functions
    const handleClipSelect = useCallback((clip: TimelineClip) => {
        setState(prev => ({ ...prev, selectedClip: clip }));
    }, []);

    const handleClipDelete = useCallback((clipId: string) => {
        setState(prev => ({
            ...prev,
            selectedClip: prev.selectedClip?.id === clipId ? null : prev.selectedClip,
        }));
    }, []);

    const handleClipMove = useCallback((clipId: string, newStartTime: number) => {
        // This would be implemented with proper clip management
        console.log('Move clip', clipId, 'to', newStartTime);
    }, []);

    const handleClipResize = useCallback((clipId: string, newDuration: number) => {
        // This would be implemented with proper clip management
        console.log('Resize clip', clipId, 'to', newDuration);
    }, []);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

            switch (e.code) {
                case 'Space':
                    e.preventDefault();
                    togglePlay();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    handleSeek(Math.max(0, state.currentTime - 5));
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    handleSeek(Math.min(state.duration, state.currentTime + 5));
                    break;
                case 'KeyM':
                    e.preventDefault();
                    toggleMute();
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [state.currentTime, state.duration, togglePlay, toggleMute, handleSeek]);

    // Cleanup URL on unmount
    useEffect(() => {
        return () => {
            if (state.videoSrc) {
                URL.revokeObjectURL(state.videoSrc);
            }
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [state.videoSrc]);

    return {
        ...state,
        videoUrl: state.videoSrc,
        videoRef: videoRef,
        handleVideoRef: videoRef,
        handleFileChange,
        togglePlay,
        toggleMute,
        handleTimeUpdate,
        handleLoadedMetadata,
        handleSeek,
        setPlaybackSpeed,
        setVolume,
        setTrimStart,
        setTrimEnd,
        addTextLayer,
        updateTextLayer,
        deleteTextLayer,
        setFilter,
        resetFilters,
        handleClipSelect,
        handleClipDelete,
        handleClipMove,
        handleClipResize,
    };
};
