import { FilterPreset } from "./types";
import { MATRICES } from "./matrices";

export const FILTER_PRESETS: FilterPreset[] = [
    {
        id: 'none',
        name: 'Normal',
        thumbnailColor: 'linear-gradient(45deg, #eee 0%, #ccc 100%)',
        filters: []
    },
    {
        id: 'vintage',
        name: 'Vintage',
        thumbnailColor: 'linear-gradient(45deg, #fce 0%, #db9 100%)',
        filters: [
            { type: 'ColorMatrix', options: { matrix: MATRICES.Vintage } },
            { type: 'Noise', options: { noise: 30 } } // Subtle grain
        ]
    },
    {
        id: 'sepia',
        name: 'Sepia',
        thumbnailColor: '#d6b88b',
        filters: [
            { type: 'ColorMatrix', options: { matrix: MATRICES.Sepia } }
        ]
    },
    {
        id: 'grayscale',
        name: 'B&W',
        thumbnailColor: '#555',
        filters: [
            { type: 'ColorMatrix', options: { matrix: MATRICES.BlackAndWhite } },
            { type: 'AppBrightness', options: { brightness: 0.1 } } // Slight pop
        ]
    },
    {
        id: 'kodachrome',
        name: 'Kodak',
        thumbnailColor: 'linear-gradient(45deg, #f00 0%, #ff0 100%)',
        filters: [
            { type: 'ColorMatrix', options: { matrix: MATRICES.Kodachrome } },
            { type: 'Saturation', options: { saturation: 0.2 } }
        ]
    },
    {
        id: 'technicolor',
        name: 'Techni',
        thumbnailColor: 'linear-gradient(45deg, #0f0 0%, #00f 100%)',
        filters: [
            { type: 'ColorMatrix', options: { matrix: MATRICES.Technicolor } }
        ]
    },
    {
        id: 'polaroid',
        name: 'Polaroid',
        thumbnailColor: '#ffebd4',
        filters: [
            { type: 'ColorMatrix', options: { matrix: MATRICES.Polaroid } },
            { type: 'AppBrightness', options: { brightness: 0.05 } }
        ]
    }
];

// Note: 'AppBrightness' is a workaround hook if 'Brightness' key differs in Fabric version.
// Using 'Brightness' standard for now.
