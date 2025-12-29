export type FilterType =
    | 'Brightness'
    | 'Contrast'
    | 'Saturation'
    | 'Blur'
    | 'Noise'
    | 'Pixelate'
    | 'Sepia'
    | 'Kodachrome'
    | 'Vintage'
    | 'Technicolor'
    | 'Polaroid'
    | 'ColorMatrix'
    | 'AppBrightness';

export interface FilterConfig {
    type: FilterType;
    options?: Record<string, any>;
    matrix?: number[]; // For ColorMatrix
}

export interface FilterPreset {
    id: string;
    name: string;
    thumbnailColor?: string; // CSS gradient or color for UI
    filters: FilterConfig[];
}
