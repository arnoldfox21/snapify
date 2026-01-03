export type LayerType = 'video' | 'audio' | 'text' | 'image' | 'sticker' | 'shape';

// Common properties for all layers
export interface BaseLayer {
    id: string;
    type: LayerType;
    name: string;
    isVisible: boolean;
    isLocked: boolean;

    // Timeline Placement
    startTime: number; // in seconds
    duration: number; // in seconds

    // Stacking
    zIndex: number;
    trackId?: number; // Optional visual grouping
}

// Transform properties for visual layers (text, image, video)
export interface Transform {
    x: number; // 0-1 relative to canvas width? Or pixels. CapCut usually uses pixels or percentage. Let's start with pixels for Konva compatibility.
    y: number;
    scaleX: number;
    scaleY: number;
    rotation: number; // degrees
    opacity: number; // 0-1
}

export interface AnimationMetadata {
    type: string;
    duration: number; // seconds
    easing?: string;
}

export interface VisualLayer extends BaseLayer, Transform {
    animation?: {
        in?: AnimationMetadata;
        out?: AnimationMetadata;
    };
}

// --- Specific Layer Types ---

export interface TextLayer extends VisualLayer {
    type: 'text';
    content: string;
    style: {
        fontFamily: string;
        fontSize: number;
        fontWeight: string | number;
        fill: string; // Color hex
        stroke?: string;
        strokeWidth?: number;
        textAlign: 'left' | 'center' | 'right';
        lineHeight?: number;
        letterSpacing?: number;
        backgroundColor?: string;
        shadowColor?: string;
        shadowBlur?: number;
    };
}

export interface MediaLayer extends VisualLayer {
    type: 'video' | 'image';
    source: string; // URL, Blob URL, or asset path
    // Video specific
    volume?: number; // 0-1
    isMuted?: boolean;
    trimStart?: number; // seconds offset from source file start
    playbackRate?: number;
    resourceWidth: number; // Original dimensions
    resourceHeight: number;
}

export interface StickerLayer extends VisualLayer {
    type: 'sticker';
    url: string;
}

export type Layer = TextLayer | MediaLayer | StickerLayer; // Add others as implemented

// --- Editor State ---

export interface EditorState {
    config: {
        width: number;
        height: number;
        fps: number;
        duration: number; // Total timeline duration
    };

    // Normalized Data
    layers: Record<string, Layer>;
    layerOrder: string[]; // Array of IDs sorted by zIndex (or separate logic)

    // Selection & Playback
    selectedLayerIds: string[];
    currentTime: number;
    isPlaying: boolean;

    // Global Editor Settings
    zoomLevel: number;
}
