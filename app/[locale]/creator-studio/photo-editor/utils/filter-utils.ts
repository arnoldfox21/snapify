// @ts-ignore
import { fabric } from "fabric";
// In v6 filters are under fabric.Image.filters or similar.
// We need to robustly handle this.

export const applyFilter = (object: any, filterType: string, value: any) => {
    if (!object || object.type !== 'image') return;

    // This is a simplified implementation. Real world usage needs to manage filter index.
    // For now we assume one filter per type or just additive.

    // Dynamic import inside component was safer for Fabric load, 
    // but here we are in a util. We might need to pass the fabric instance.
    // So this util might just return the config object or be used inside the hook.

    // Let's implement logic inside useEditor for simplicity of importing "fabric" dynamically.
    return;
};

export const filterConfig = [
    { id: 'brightness', label: 'Brightness', min: -1, max: 1, step: 0.05, filter: 'Brightness' },
    { id: 'contrast', label: 'Contrast', min: -1, max: 1, step: 0.05, filter: 'Contrast' },
    { id: 'saturation', label: 'Saturation', min: -1, max: 1, step: 0.05, filter: 'Saturation' },
    { id: 'blur', label: 'Blur', min: 0, max: 1, step: 0.05, filter: 'Blur' },
    { id: 'noise', label: 'Noise', min: 0, max: 1000, step: 10, filter: 'Noise' },
];
