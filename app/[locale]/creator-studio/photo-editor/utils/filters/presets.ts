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
            { type: 'ColorMatrix', options: { matrix: MATRICES.PolaroidLegacy } },
            { type: 'AppBrightness', options: { brightness: 0.05 } }
        ]
    }, // <-- Added comma here
    // NEW PRESETS
    {
        id: 'lomography',
        name: 'Lomo',
        thumbnailColor: 'linear-gradient(45deg, #0aa 0%, #a00 100%)',
        filters: [
            { type: 'ColorMatrix', options: { matrix: MATRICES.TechnicolorLegacy } }, // High saturation/contrast
            { type: 'Contrast', options: { contrast: 0.15 } },
            { type: 'AppBrightness', options: { brightness: -0.05 } } // Slight vignette feel
        ]
    },
    {
        id: 'cinematic',
        name: 'Cinema',
        thumbnailColor: 'linear-gradient(45deg, #099 0%, #f90 100%)',
        filters: [
            // Simulation of Teal & Orange using matrix + adjustments
            { type: 'Contrast', options: { contrast: 0.1 } },
            { type: 'Saturation', options: { saturation: 0.2 } },
            // We can use a custom matrix or reuse Vintage/Sepia slightly blended
            // For now, let's try VintagePinhole which acts as a good base for 'Look'
            { type: 'ColorMatrix', options: { matrix: MATRICES.VintagePinhole } }
        ]
    },
    {
        id: 'warmth',
        name: 'Warmth',
        thumbnailColor: '#fe8',
        filters: [
            {
                type: 'ColorMatrix', options: {
                    matrix: [
                        1.1, 0, 0, 0, 0,
                        0, 1.05, 0, 0, 0,
                        0, 0, 0.9, 0, 0,
                        0, 0, 0, 1, 0
                    ]
                }
            }, // Manual simple warm matrix
            { type: 'Saturation', options: { saturation: 0.1 } }
        ]
    },
    {
        id: 'cool',
        name: 'Cool',
        thumbnailColor: '#8ef',
        filters: [
            {
                type: 'ColorMatrix', options: {
                    matrix: [
                        0.9, 0, 0, 0, 0,
                        0, 0.95, 0, 0, 0,
                        0, 0, 1.15, 0, 0,
                        0, 0, 0, 1, 0
                    ]
                }
            }, // Manual simple cool matrix
            { type: 'AppBrightness', options: { brightness: 0.05 } }
        ]
    },
    {
        id: 'noir',
        name: 'Noir',
        thumbnailColor: '#222',
        filters: [
            { type: 'ColorMatrix', options: { matrix: MATRICES.BlackAndWhite } },
            { type: 'Contrast', options: { contrast: 0.3 } },
            { type: 'AppBrightness', options: { brightness: -0.1 } } // Darker
        ]
    },
    {
        id: 'fade',
        name: 'Fade',
        thumbnailColor: '#abc',
        filters: [
            { type: 'Contrast', options: { contrast: -0.15 } },
            { type: 'AppBrightness', options: { brightness: 0.1 } },
            { type: 'Saturation', options: { saturation: -0.2 } }
        ]
    }
];

// Note: 'AppBrightness' is a workaround hook if 'Brightness' key differs in Fabric version.
// Using 'Brightness' standard for now.
