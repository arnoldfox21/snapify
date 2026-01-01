import { useState, useRef, useEffect, useCallback, useReducer } from 'react';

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
    isMuted: boolean;
    currentTime: number;
    duration: number;
    videoDimensions: { width: number; height: number };
    playbackSpeed: number;
    volume: number;
    trimStart: number;
    trimEnd: number;
    selectedClip: TimelineClip | null;
    textLayers: TextLayer[];
    filters: FilterSettings;
    crop: CropSettings;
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

type EditorAction =
    | { type: 'SET_FILE'; payload: { file: File; src: string } }
    | { type: 'TOGGLE_PLAY' }
    | { type: 'SET_PLAYING'; payload: boolean }
    | { type: 'TOGGLE_MUTE' }
    | { type: 'SET_TIME'; payload: number }
    | { type: 'SET_DURATION'; payload: number }
    | { type: 'SET_DIMENSIONS'; payload: { width: number; height: number } }
    | { type: 'SET_SPEED'; payload: number }
    | { type: 'SET_VOLUME'; payload: number }
    | { type: 'ADD_TEXT'; payload: TextLayer }
    | { type: 'UPDATE_TEXT'; payload: { id: string; updates: Partial<TextLayer> } }
    | { type: 'DELETE_TEXT'; payload: string }
    | { type: 'SET_FILTER'; payload: { key: keyof FilterSettings; value: number } }
    | { type: 'RESET_FILTERS' }
    | { type: 'SET_FILTER'; payload: { key: keyof FilterSettings; value: number } }
    | { type: 'RESET_FILTERS' }
    | { type: 'SELECT_CLIP'; payload: TimelineClip | null }
    | { type: 'UPDATE_CROP'; payload: Partial<CropSettings> }
    | { type: 'RESET_CROP' }
    | { type: 'MOVE_CLIP'; payload: { id: string; newStartTime: number } }
    | { type: 'RESIZE_CLIP'; payload: { id: string; newDuration: number } };

const initialState: VideoEditorState = {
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

const editorReducer = (state: VideoEditorState, action: EditorAction): VideoEditorState => {
    switch (action.type) {
        case 'SET_FILE':
            return {
                ...initialState,
                videoSrc: action.payload.src,
                videoFile: action.payload.file,
            };
        case 'TOGGLE_PLAY':
            return { ...state, isPlaying: !state.isPlaying };
        case 'SET_PLAYING':
            return { ...state, isPlaying: action.payload };
        case 'TOGGLE_MUTE':
            return { ...state, isMuted: !state.isMuted };
        case 'SET_TIME':
            return { ...state, currentTime: action.payload };
        case 'SET_DURATION':
            return { ...state, duration: action.payload, trimEnd: action.payload };
        case 'SET_DIMENSIONS':
            return { ...state, videoDimensions: action.payload };
        case 'SET_SPEED':
            return { ...state, playbackSpeed: action.payload };
        case 'SET_VOLUME':
            return { ...state, volume: action.payload };
        case 'ADD_TEXT':
            return { ...state, textLayers: [...state.textLayers, action.payload] };
        case 'UPDATE_TEXT':
            return {
                ...state,
                textLayers: state.textLayers.map(layer =>
                    layer.id === action.payload.id ? { ...layer, ...action.payload.updates } : layer
                ),
            };
        case 'DELETE_TEXT':
            return {
                ...state,
                textLayers: state.textLayers.filter(layer => layer.id !== action.payload),
            };
        case 'SET_FILTER':
            return {
                ...state,
                filters: { ...state.filters, [action.payload.key]: action.payload.value },
            };
        case 'RESET_FILTERS':
            return {
                ...state,
                filters: initialState.filters,
            };
        case 'SELECT_CLIP':
            return { ...state, selectedClip: action.payload };
        case 'UPDATE_CROP':
            return {
                ...state,
                crop: { ...state.crop, ...action.payload }
            };
        case 'RESET_CROP':
            return {
                ...state,
                crop: initialState.crop
            };
        case 'MOVE_CLIP':
            // Logic to move text layers
            return {
                ...state,
                textLayers: state.textLayers.map(layer =>
                    layer.id === action.payload.id || `text-${layer.id}` === action.payload.id
                        ? { ...layer, startTime: action.payload.newStartTime, endTime: action.payload.newStartTime + (layer.endTime - layer.startTime) }
                        : layer
                ),
                // If we had a tracks array in state, we would update it here too.
                // For now, page.tsx derives tracks from textLayers, so updating textLayers is enough for text.
                // For main video, we might need separate state if we want to move it (usually locked at 0).
            };
        case 'RESIZE_CLIP':
            if (action.payload.id === 'video-main' || action.payload.id === 'main-video') {
                return {
                    ...state,
                    trimEnd: action.payload.newDuration
                };
            }
            return {
                ...state,
                textLayers: state.textLayers.map(layer =>
                    layer.id === action.payload.id || `text-${layer.id}` === action.payload.id
                        ? { ...layer, endTime: layer.startTime + action.payload.newDuration }
                        : layer
                ),
            };
        default:
            return state;
    }
};

export const useVideoEditor = () => {
    const [state, dispatch] = useReducer(editorReducer, initialState);
    const videoRef = useRef<HTMLVideoElement>(null);
    const videoRefCallback = useRef<HTMLVideoElement | null>(null);

    // Use a callback ref to handle the video element mounting
    const handleVideoRef = useCallback((node: HTMLVideoElement | null) => {
        videoRefCallback.current = node;
        // Also update the mutable ref for legacy compatibility if needed, 
        // though we should prefer videoRefCallback.current
        (videoRef as any).current = node;
    }, []);

    const handleFileChange = useCallback((file: File) => {
        const url = URL.createObjectURL(file);
        dispatch({ type: 'SET_FILE', payload: { file, src: url } });
    }, []);

    const togglePlay = useCallback(() => {
        const video = videoRefCallback.current;
        if (!video) return;

        if (video.paused) {
            video.play().then(() => {
                dispatch({ type: 'SET_PLAYING', payload: true });
            }).catch(e => console.error("Play failed", e));
        } else {
            video.pause();
            dispatch({ type: 'SET_PLAYING', payload: false });
        }
    }, []);

    // Effect to enforce play state if it gets out of sync (e.g. external pause)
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
    }, [state.videoSrc]); // Re-bind on new video source

    const toggleMute = useCallback(() => {
        const video = videoRefCallback.current;
        if (!video) return;
        video.muted = !video.muted;
        dispatch({ type: 'TOGGLE_MUTE' });
    }, []);

    const handleTimeUpdate = useCallback(() => {
        const video = videoRefCallback.current;
        if (!video) return;
        dispatch({ type: 'SET_TIME', payload: video.currentTime });
    }, []);

    const handleLoadedMetadata = useCallback(() => {
        const video = videoRefCallback.current;
        if (!video) return;
        dispatch({ type: 'SET_DURATION', payload: video.duration });
        dispatch({ type: 'SET_DIMENSIONS', payload: { width: video.videoWidth, height: video.videoHeight } });
    }, []);

    const handleSeek = useCallback((time: number) => {
        const video = videoRefCallback.current;
        if (!video) return;
        video.currentTime = time;
        dispatch({ type: 'SET_TIME', payload: time });
    }, []);

    const setPlaybackSpeed = useCallback((speed: number) => {
        const video = videoRefCallback.current;
        if (!video) return;
        video.playbackRate = speed;
        dispatch({ type: 'SET_SPEED', payload: speed });
    }, []);

    const setVolume = useCallback((volume: number) => {
        const video = videoRefCallback.current;
        if (!video) return;
        video.volume = volume;
        dispatch({ type: 'SET_VOLUME', payload: volume });
    }, []);

    // Text layer functions
    const addTextLayer = useCallback((textLayer: Omit<TextLayer, 'id'>) => {
        const id = `text-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        dispatch({ type: 'ADD_TEXT', payload: { ...textLayer, id } });
        return id;
    }, []);

    const updateTextLayer = useCallback((id: string, updates: Partial<TextLayer>) => {
        dispatch({ type: 'UPDATE_TEXT', payload: { id, updates } });
    }, []);

    const deleteTextLayer = useCallback((id: string) => {
        dispatch({ type: 'DELETE_TEXT', payload: id });
    }, []);

    const setFilter = useCallback((key: keyof FilterSettings, value: number) => {
        dispatch({ type: 'SET_FILTER', payload: { key, value } });
    }, []);

    const resetFilters = useCallback(() => {
        dispatch({ type: 'RESET_FILTERS' });
    }, []);

    const handleClipSelect = useCallback((clip: TimelineClip) => {
        dispatch({ type: 'SELECT_CLIP', payload: clip });
    }, []);

    const handleClipDelete = useCallback((clipId: string) => {
        // In a real app, this would delete from tracks. 
        // Here we just deselect if it matches
        if (state.selectedClip?.id === clipId) {
            dispatch({ type: 'SELECT_CLIP', payload: null });
        }
    }, [state.selectedClip]);

    const handleClipMove = useCallback((clipId: string, newStartTime: number) => {
        dispatch({ type: 'MOVE_CLIP', payload: { id: clipId, newStartTime } });
    }, []);

    const handleClipResize = useCallback((clipId: string, newDuration: number) => {
        dispatch({ type: 'RESIZE_CLIP', payload: { id: clipId, newDuration } });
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

    // Cleanup URL
    useEffect(() => {
        return () => {
            if (state.videoSrc) {
                URL.revokeObjectURL(state.videoSrc);
            }
        };
    }, [state.videoSrc]);

    return {
        ...state,
        videoUrl: state.videoSrc,
        videoRef: videoRef, // Keep ensuring ref is passed, actually we want the callback ref for internal use but pass stable ref obj to external
        handleVideoRef,
        handleFileChange,
        togglePlay,
        toggleMute,
        handleTimeUpdate,
        handleLoadedMetadata,
        handleSeek,
        setPlaybackSpeed,
        setVolume,
        setTrimStart: (time: number) => { }, // Placeholder
        setTrimEnd: (time: number) => { }, // Placeholder
        addTextLayer,
        updateTextLayer,
        deleteTextLayer,
        setFilter,
        resetFilters,
        handleClipSelect,
        handleClipDelete,
        handleClipMove,
        handleClipResize,
        crop: state.crop,
        updateCrop: (crop: Partial<CropSettings>) => dispatch({ type: 'UPDATE_CROP', payload: crop }),
        resetCrop: () => dispatch({ type: 'RESET_CROP' }),
    };
};

export interface CropSettings {
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    scaleX: number;
    scaleY: number;
}
