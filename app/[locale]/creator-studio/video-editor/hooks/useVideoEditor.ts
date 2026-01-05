import { useState, useRef, useEffect, useCallback, useReducer } from 'react';
import {
    EditorState,
    Layer,
    TextLayer,
    MediaLayer,
    StickerLayer,
    LayerType
} from './editorTypes';

// Re-export new types
export type {
    EditorState,
    Layer,
    TextLayer,
    MediaLayer,
    StickerLayer,
    LayerType
} from './editorTypes';



// Redefining TimelineTrack/Clip for the UI to consume (derived state)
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
    type: LayerType;
    name: string;
    startTime: number;
    duration: number;
    color?: string;
    thumbnail?: string;
    muted?: boolean;
    layerId: string; // Reference to the actual layer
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

export interface CropSettings {
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    scaleX: number;
    scaleY: number;
}

type EditorAction =
    | { type: 'SET_FILE'; payload: { file: File; src: string } }
    | { type: 'SET_PLAYING'; payload: boolean }
    | { type: 'TOGGLE_MUTE' }
    | { type: 'SET_TIME'; payload: number }
    | { type: 'SET_DURATION'; payload: number }
    | { type: 'SET_DIMENSIONS'; payload: { width: number; height: number } }
    | { type: 'SET_SPEED'; payload: number }
    | { type: 'SET_VOLUME'; payload: number }
    | { type: 'ADD_LAYER'; payload: Layer }
    | { type: 'UPDATE_LAYER'; payload: { id: string; updates: Partial<Layer> } }
    | { type: 'DELETE_LAYER'; payload: string }
    | { type: 'SELECT_LAYER'; payload: string | null }
    | { type: 'SET_FILTER'; payload: { key: keyof FilterSettings; value: number } }
    | { type: 'SET_FILTER_PRESET'; payload: string }
    | { type: 'SET_FILTER_INTENSITY'; payload: number }
    | { type: 'SET_FILTERS'; payload: Partial<FilterSettings> }
    | { type: 'RESET_FILTERS' }
    | { type: 'UPDATE_CROP'; payload: Partial<CropSettings> }
    | { type: 'RESET_CROP' };

// Extended State including non-normalized UI state
interface FullEditorState extends EditorState {
    videoSrc: string | null;
    videoFile: File | null;
    isMuted: boolean;
    volume: number;
    playbackSpeed: number;
    selectedFilterPreset: string;
    filterIntensity: number;
    filters: FilterSettings;
    crop: CropSettings;
}

const initialState: FullEditorState = {
    config: {
        width: 1920,
        height: 1080,
        fps: 30,
        duration: 0,
    },
    layers: {},
    layerOrder: [],
    selectedLayerIds: [],
    currentTime: 0,
    isPlaying: false,
    zoomLevel: 1,

    // UI/Legacy State
    videoSrc: null,
    videoFile: null,
    isMuted: false,
    volume: 1,
    playbackSpeed: 1,
    selectedFilterPreset: 'None',
    filterIntensity: 100,
    filters: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hue: 0,
        blur: 0,
        sepia: 0,
        grayscale: 0,
    },
    crop: {
        x: 0,
        y: 0,
        width: 100,
        height: 100,
        rotation: 0,
        scaleX: 1,
        scaleY: 1,
    }
};

const editorReducer = (state: FullEditorState, action: EditorAction): FullEditorState => {
    switch (action.type) {
        case 'SET_FILE':
            return {
                ...initialState,
                videoSrc: action.payload.src,
                videoFile: action.payload.file,
            };
        case 'SET_PLAYING':
            return { ...state, isPlaying: action.payload };
        case 'TOGGLE_MUTE':
            return { ...state, isMuted: !state.isMuted };
        case 'SET_TIME':
            return { ...state, currentTime: action.payload };
        case 'SET_DURATION':
            return {
                ...state,
                config: { ...state.config, duration: action.payload }
            };
        case 'SET_DIMENSIONS':
            return {
                ...state,
                config: { ...state.config, width: action.payload.width, height: action.payload.height }
            };
        case 'SET_SPEED':
            return { ...state, playbackSpeed: action.payload };
        case 'SET_VOLUME':
            return { ...state, volume: action.payload };

        // --- Layer Actions ---
        case 'ADD_LAYER': {
            const newLayer = action.payload;
            // Determine Z-Index: Max + 1
            const maxZ = state.layerOrder.reduce((max, id) => Math.max(max, state.layers[id]?.zIndex || 0), 0);
            newLayer.zIndex = maxZ + 1;

            return {
                ...state,
                layers: { ...state.layers, [newLayer.id]: newLayer },
                layerOrder: [...state.layerOrder, newLayer.id]
            };
        }
        case 'UPDATE_LAYER': {
            const { id, updates } = action.payload;
            const existing = state.layers[id];
            if (!existing) return state;

            // Handle Z-Index reordering if changed (future implementation)

            return {
                ...state,
                layers: {
                    ...state.layers,
                    [id]: { ...existing, ...updates } as Layer
                }
            };
        }
        case 'DELETE_LAYER': {
            const idToDelete = action.payload;
            const { [idToDelete]: deleted, ...remainingLayers } = state.layers;
            return {
                ...state,
                layers: remainingLayers,
                layerOrder: state.layerOrder.filter(id => id !== idToDelete),
                selectedLayerIds: state.selectedLayerIds.filter(id => id !== idToDelete)
            };
        }
        case 'SELECT_LAYER':
            return {
                ...state,
                selectedLayerIds: action.payload ? [action.payload] : []
            };

        // --- Filter & Crop ---
        case 'SET_FILTER':
            return {
                ...state,
                filters: { ...state.filters, [action.payload.key]: action.payload.value },
                selectedFilterPreset: 'Custom', // Switch to custom when manually adjusting
            };
        case 'SET_FILTER_PRESET':
            return {
                ...state,
                selectedFilterPreset: action.payload,
                filterIntensity: 100, // Reset intensity when changing preset
            };
        case 'SET_FILTER_INTENSITY':
            return {
                ...state,
                filterIntensity: action.payload,
            };
        case 'SET_FILTERS':
            return {
                ...state,
                filters: { ...state.filters, ...action.payload },
            };
        case 'RESET_FILTERS':
            return {
                ...state,
                filters: initialState.filters,
                selectedFilterPreset: 'None',
                filterIntensity: 100
            };
        case 'UPDATE_CROP':
            return { ...state, crop: { ...state.crop, ...action.payload } };
        case 'RESET_CROP':
            return { ...state, crop: initialState.crop };

        default:
            return state;
    }
};

export const useVideoEditor = () => {
    const [state, dispatch] = useReducer(editorReducer, initialState);
    const videoRef = useRef<HTMLVideoElement>(null);
    const videoRefCallback = useRef<HTMLVideoElement | null>(null);

    // Video Element helpers
    const handleVideoRef = useCallback((node: HTMLVideoElement | null) => {
        videoRefCallback.current = node;
        (videoRef as any).current = node;
    }, []);

    const togglePlay = useCallback(() => {
        const video = videoRefCallback.current;
        if (!video) return;

        if (video.paused) {
            video.play().catch(e => console.error("Play failed", e));
            dispatch({ type: 'SET_PLAYING', payload: true });
        } else {
            video.pause();
            dispatch({ type: 'SET_PLAYING', payload: false });
        }
    }, []);

    // Sync play state
    useEffect(() => {
        const video = videoRefCallback.current;
        if (!video) return;

        const handlePlay = () => dispatch({ type: 'SET_PLAYING', payload: true });
        const handlePause = () => dispatch({ type: 'SET_PLAYING', payload: false });

        video.addEventListener('play', handlePlay);
        video.addEventListener('pause', handlePause);
        return () => {
            video.removeEventListener('play', handlePlay);
            video.removeEventListener('pause', handlePause);
        }
    }, [state.videoSrc]);

    // ACTIONS
    const handleFileChange = useCallback((file: File) => {
        const url = URL.createObjectURL(file);
        dispatch({ type: 'SET_FILE', payload: { file, src: url } });
    }, []);

    const handleSeek = useCallback((time: number) => {
        const video = videoRefCallback.current;
        if (!video) return;
        video.currentTime = time;
        dispatch({ type: 'SET_TIME', payload: time });
    }, []);

    // Text Layers (Wrapper for ADD_LAYER)
    const addTextLayer = useCallback((textLayer: Omit<TextLayer, 'id' | 'type' | 'zIndex' | 'isVisible' | 'isLocked'>) => {
        const id = `text-${Date.now()}`;
        const newLayer: TextLayer = {
            id,
            type: 'text',
            name: textLayer.name || 'Text Layer',
            isVisible: true,
            isLocked: false,
            zIndex: 0, // Reducer handles this
            startTime: textLayer.startTime,
            duration: textLayer.duration,
            content: textLayer.content,
            style: textLayer.style,
            x: textLayer.x,
            y: textLayer.y,
            scaleX: textLayer.scaleX ?? 1,
            scaleY: textLayer.scaleY ?? 1,
            rotation: textLayer.rotation ?? 0,
            opacity: textLayer.opacity ?? 1,
        };

        dispatch({ type: 'ADD_LAYER', payload: newLayer });
        return id;
    }, []);

    const updateTextLayer = useCallback((id: string, updates: Partial<Layer>) => {
        dispatch({ type: 'UPDATE_LAYER', payload: { id, updates } });
    }, []);

    const deleteTextLayer = useCallback((id: string) => {
        dispatch({ type: 'DELETE_LAYER', payload: id });
    }, []);

    // Sticker Layers
    const addStickerLayer = useCallback((url: string, options?: Partial<StickerLayer>) => {
        const id = `sticker-${Date.now()}`;
        const newLayer: StickerLayer = {
            id,
            type: 'sticker',
            name: 'Sticker',
            isVisible: true,
            isLocked: false,
            zIndex: 0,
            startTime: options?.startTime || 0,
            duration: options?.duration || 5, // Default duration
            url,
            x: options?.x || 0,
            y: options?.y || 0,
            scaleX: options?.scaleX || 1,
            scaleY: options?.scaleY || 1,
            rotation: options?.rotation || 0,
            opacity: options?.opacity || 1,
        };
        dispatch({ type: 'ADD_LAYER', payload: newLayer });
        return id;
    }, []);

    const deleteStickerLayer = useCallback((id: string) => {
        dispatch({ type: 'DELETE_LAYER', payload: id });
    }, []);

    // Clip Selection Wrappers
    const handleClipSelect = useCallback((clip: TimelineClip) => {
        // Extract layer ID from clip ID (assuming 1:1 for now)
        // Clip ID might be "text-123" or just "123".
        // In this new sys, clip.id should be the layer.id
        const layerId = clip.id;
        dispatch({ type: 'SELECT_LAYER', payload: layerId });
    }, []);

    const handleDeselect = useCallback(() => {
        dispatch({ type: 'SELECT_LAYER', payload: null });
    }, []);

    const handleClipMove = useCallback((clipId: string, newStartTime: number) => {
        // Find layer
        const layer = state.layers[clipId];
        if (layer) {
            const duration = layer.duration;
            dispatch({
                type: 'UPDATE_LAYER',
                payload: {
                    id: clipId,
                    updates: { startTime: newStartTime }
                }
            });
        }
    }, [state.layers]);

    const handleClipResize = useCallback((clipId: string, newDuration: number) => {
        const layer = state.layers[clipId];
        if (layer) {
            dispatch({
                type: 'UPDATE_LAYER',
                payload: {
                    id: clipId,
                    updates: { duration: newDuration }
                }
            });
        }
    }, [state.layers]);

    // Computed Properties for UI Compatibility
    const textLayers = Object.values(state.layers).filter(l => l.type === 'text') as TextLayer[];
    const stickerLayers = Object.values(state.layers).filter(l => l.type === 'sticker') as StickerLayer[];
    const selectedLayerId = state.selectedLayerIds[0] || null;

    // Time update loop
    const handleTimeUpdate = useCallback(() => {
        const video = videoRefCallback.current;
        if (!video) return;
        dispatch({ type: 'SET_TIME', payload: video.currentTime });
    }, []);

    // Metadata
    const handleLoadedMetadata = useCallback(() => {
        const video = videoRefCallback.current;
        if (!video) return;
        dispatch({ type: 'SET_DURATION', payload: video.duration });
        dispatch({ type: 'SET_DIMENSIONS', payload: { width: video.videoWidth, height: video.videoHeight } });
    }, []);

    return {
        // State
        ...state,
        videoUrl: state.videoSrc,
        duration: state.config.duration,
        videoDimensions: { width: state.config.width, height: state.config.height },

        // Legacy compat
        textLayers,
        stickerLayers,
        selectedClip: selectedLayerId ? { id: selectedLayerId, type: 'text' } as TimelineClip : null, // Mock clip object
        selectedLayerId,

        // Refs
        videoRef,
        handleVideoRef,

        // Actions
        handleFileChange,
        togglePlay,
        toggleMute: () => dispatch({ type: 'TOGGLE_MUTE' }),
        handleTimeUpdate,
        handleLoadedMetadata,
        handleSeek,
        setPlaybackSpeed: (s: number) => dispatch({ type: 'SET_SPEED', payload: s }),
        setVolume: (v: number) => dispatch({ type: 'SET_VOLUME', payload: v }),

        // Layer Actions
        addTextLayer,
        updateTextLayer,
        deleteTextLayer,
        addStickerLayer,
        deleteStickerLayer,

        // Timeline Actions
        handleClipSelect,
        handleClipDelete: deleteTextLayer,
        handleClipMove,
        handleClipResize,
        handleDeselect,

        // Filter/Crop
        selectedFilterPreset: state.selectedFilterPreset,
        filterIntensity: state.filterIntensity,
        setFilter: (key: any, value: any) => dispatch({ type: 'SET_FILTER', payload: { key, value } }),
        setFilters: (filters: Partial<FilterSettings>) => dispatch({ type: 'SET_FILTERS', payload: filters }),
        setFilterPreset: (name: string) => dispatch({ type: 'SET_FILTER_PRESET', payload: name }),
        setFilterIntensity: (value: number) => dispatch({ type: 'SET_FILTER_INTENSITY', payload: value }),
        resetFilters: () => dispatch({ type: 'RESET_FILTERS' }),
        updateCrop: (c: any) => dispatch({ type: 'UPDATE_CROP', payload: c }),
        resetCrop: () => dispatch({ type: 'RESET_CROP' }),
    };
};
