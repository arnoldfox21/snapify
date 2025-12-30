import { useState, useCallback, useEffect } from "react";
// @ts-ignore
import type { FabricObject } from "fabric";
import { useLayers } from "./useLayers";
import { useFabric } from "./useFabric";
import { styleObject } from "../utils/fabric-utils";
export const useEditor = () => {
    const { canvas, initCanvas } = useFabric();
    const { layers, activeObject, moveUp, moveDown } = useLayers(canvas);

    const addImage = useCallback((file: File) => {
        if (!canvas) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            const result = e.target?.result as string;
            if (!result) return;

            const imgElement = new Image();
            imgElement.src = result;
            imgElement.onload = () => {
                import("fabric").then((mod) => {
                    const ImgClass = mod.FabricImage;
                    const imgInstance = new ImgClass(imgElement);
                    // @ts-ignore
                    imgInstance.set('name', file.name);
                    styleObject(imgInstance);

                    // Scale to fit canvas (contain) with slight padding
                    const maxWidth = canvas.width! * 0.95;
                    const maxHeight = canvas.height! * 0.95;
                    const scale = Math.min(maxWidth / imgInstance.width!, maxHeight / imgInstance.height!);

                    imgInstance.scale(scale);

                    canvas.add(imgInstance);
                    canvas.centerObject(imgInstance);
                    canvas.setActiveObject(imgInstance);
                });
            };
        };
        reader.readAsDataURL(file);

    }, [canvas]);

    const addSticker = useCallback((url: string) => {
        if (!canvas) return;
        const imgElement = new Image();
        imgElement.src = url;
        imgElement.onload = () => {
            import("fabric").then((mod) => {
                const ImgClass = mod.FabricImage;
                const imgInstance = new ImgClass(imgElement);
                // @ts-ignore
                imgInstance.set('name', url.split('/').pop() || 'Sticker');
                styleObject(imgInstance);

                // Scale sticker if too big (e.g. 1/3 of canvas)
                const targetWidth = canvas.width! * 0.3;
                if (imgInstance.width! > targetWidth) {
                    imgInstance.scaleToWidth(targetWidth);
                }

                canvas.add(imgInstance);
                canvas.centerObject(imgInstance);
                canvas.setActiveObject(imgInstance);
            });
        };
    }, [canvas]);

    const addText = useCallback(() => {
        if (!canvas) return;
        import("fabric").then((mod) => {
            const IText = mod.IText;
            const text = new IText("Tap to edit", {
                fontFamily: "Arial",
                fill: "#000000",
                fontSize: 40
            });
            // @ts-ignore
            text.set('name', 'Text Layer');
            styleObject(text);
            canvas.add(text);
            canvas.centerObject(text);
            canvas.setActiveObject(text);
        });
    }, [canvas]);

    const addRectangle = useCallback(() => {
        if (!canvas) return;
        import("fabric").then((mod) => {
            const Rect = mod.Rect;
            const rect = new Rect({
                fill: '#ff0000',
                width: 100,
                height: 100
            });
            // @ts-ignore
            rect.set('name', 'Rectangle');
            styleObject(rect);
            canvas.add(rect);
            canvas.centerObject(rect);
            canvas.setActiveObject(rect);
        });
    }, [canvas]);

    const addCircle = useCallback(() => {
        if (!canvas) return;
        import("fabric").then((mod) => {
            const Circle = mod.Circle;
            const circle = new Circle({
                fill: '#00ff00',
                radius: 50
            });
            // @ts-ignore
            circle.set('name', 'Circle');
            styleObject(circle);
            canvas.add(circle);
            canvas.centerObject(circle);
            canvas.setActiveObject(circle);
        });
    }, [canvas]);


    const updateActiveObject = useCallback((key: string, value: any) => {
        if (!canvas) return;
        const active = canvas.getActiveObject();
        if (!active) return;

        // @ts-ignore
        active.set(key, value);
        canvas.requestRenderAll();
        // @ts-ignore
        canvas.fire('object:modified', { target: active });
    }, [canvas]);

    const [isCropping, setIsCropping] = useState(false);
    const [cropTarget, setCropTarget] = useState<FabricObject | null>(null);
    const [cropRect, setCropRect] = useState<FabricObject | null>(null);
    const [cropType, setCropType] = useState<'canvas' | 'object' | null>(null);
    const [isGlobalFilterMode, setIsGlobalFilterMode] = useState(false);
    const [activePresetId, setActivePresetId] = useState<string>('none');
    const [filterIntensity, setFilterIntensity] = useState(1);

    useEffect(() => {
        if (activeObject) {
            setIsGlobalFilterMode(false);
        }
    }, [activeObject]);

    const startCrop = useCallback(() => {
        if (!canvas) return;
        const active = canvas.getActiveObject();

        import("fabric").then((mod) => {
            const Rect = mod.Rect;

            if (active && active.type === 'image') {
                // OBJECT CROP MODE
                setCropType('object');
                setCropTarget(active);

                // Lock the image
                active.selectable = false;
                active.evented = false;

                // @ts-ignore
                const width = active.getScaledWidth();
                // @ts-ignore
                const height = active.getScaledHeight();

                const rect = new Rect({
                    left: active.left,
                    top: active.top,
                    width: width,
                    height: height,
                    fill: 'rgba(0,0,0,0.3)',
                    stroke: '#fff',
                    strokeWidth: 1.5,
                    strokeDashArray: [6, 6],
                    cornerColor: '#fff',
                    cornerStrokeColor: '#000',
                    borderColor: '#fff',
                    cornerStyle: 'circle',
                    transparentCorners: false,
                    cornerSize: 12,
                    touchCornerSize: 40, // Keep large touch area for usability
                    padding: 0, // Reduced from 10
                    hasBorders: false, // Hide default selection border
                    originX: 'center',
                    originY: 'center',
                    // @ts-ignore
                    isCropRect: true
                });

                canvas.add(rect);
                canvas.setActiveObject(rect);
                setCropRect(rect);
            } else {
                // CANVAS CROP MODE
                setCropType('canvas');
                canvas.discardActiveObject(); // Deselect generic objects

                // Create rect matching entire canvas (slightly inset so handles are visible)
                const width = (canvas.width || 800) * 0.9;
                const height = (canvas.height || 600) * 0.9;

                const rect = new Rect({
                    left: (canvas.width || 800) / 2,
                    top: (canvas.height || 600) / 2,
                    width: width,
                    height: height,
                    fill: 'rgba(0,0,0,0)', // Transparent for canvas crop
                    stroke: '#2563eb', // Primary blue
                    strokeWidth: 1.5,
                    strokeDashArray: [6, 6],
                    cornerColor: '#fff', // White handles
                    cornerStrokeColor: '#2563eb', // Blue border for handles
                    borderColor: '#2563eb',
                    cornerStyle: 'circle',
                    transparentCorners: false,
                    cornerSize: 12,
                    touchCornerSize: 40, // Keep large touch area for usability
                    padding: 0, // Reduced from 10
                    hasBorders: false, // Hide default selection border
                    originX: 'center',
                    originY: 'center',
                    lockRotation: true,
                    // @ts-ignore
                    isCropRect: true // Helper flag
                });

                canvas.add(rect);
                canvas.setActiveObject(rect);
                setCropRect(rect);
            }

            setIsCropping(true);
            canvas.requestRenderAll();
        });
    }, [canvas]);

    const performCrop = useCallback(() => {
        if (!canvas || !cropRect) return;

        if (cropType === 'object') {
            if (!cropTarget) return;
            import("fabric").then((mod) => {
                const Rect = mod.Rect;

                // Calculate crop relative to image
                // @ts-ignore
                const cropLeft = cropRect.left - cropTarget.left;
                // @ts-ignore
                const cropTop = cropRect.top - cropTarget.top;

                const clipPath = new Rect({
                    // @ts-ignore
                    width: cropRect.getScaledWidth(),
                    // @ts-ignore
                    height: cropRect.getScaledHeight(),
                    left: cropLeft,
                    top: cropTop,
                    originX: 'center',
                    originY: 'center'
                });

                // @ts-ignore
                cropTarget.clipPath = clipPath;

                // Reset
                canvas.remove(cropRect);
                cropTarget.selectable = true;
                cropTarget.evented = true;
                canvas.setActiveObject(cropTarget);

                setCropTarget(null);
                setCropRect(null);
                setCropType(null);
                setIsCropping(false);

                canvas.requestRenderAll();
                // @ts-ignore
                canvas.fire('object:modified', { target: cropTarget });
            });
        } else if (cropType === 'canvas') {
            // CANVAS CROP
            // @ts-ignore
            const newWidth = cropRect.getScaledWidth();
            // @ts-ignore
            const newHeight = cropRect.getScaledHeight();
            // @ts-ignore
            const rectLeft = cropRect.left - (newWidth / 2);
            // @ts-ignore
            const rectTop = cropRect.top - (newHeight / 2);

            // 1. Shift all objects
            const objects = canvas.getObjects();
            objects.forEach((obj) => {
                if (obj === cropRect) return;
                // @ts-ignore
                obj.left -= rectLeft;
                // @ts-ignore
                obj.top -= rectTop;
                // @ts-ignore
                obj.setCoords();
            });

            // 2. Resize Canvas
            canvas.setDimensions({ width: newWidth, height: newHeight });
            setCanvasSize({ width: newWidth, height: newHeight });

            // 3. Reset Crop UI
            canvas.remove(cropRect);
            setCropRect(null);
            setCropType(null);
            setIsCropping(false);

            canvas.requestRenderAll();
        }
    }, [canvas, cropTarget, cropRect, cropType]);

    const cancelCrop = useCallback(() => {
        if (!canvas || !cropRect) return;

        canvas.remove(cropRect);

        if (cropTarget) {
            cropTarget.selectable = true;
            cropTarget.evented = true;
            canvas.setActiveObject(cropTarget);
        }

        setCropTarget(null);
        setCropRect(null);
        setCropType(null);
        setIsCropping(false);

        canvas.requestRenderAll();
    }, [canvas, cropTarget, cropRect]);

    const applyFilter = useCallback((filterName: string, value: number) => {
        if (!canvas) return;

        // Define targets: either active object or ALL images if global mode
        let targets: FabricObject[] = [];

        const active = canvas.getActiveObject();
        // @ts-ignore
        if (!isGlobalFilterMode && active && active.type === 'image') {
            targets = [active];
        } else if (isGlobalFilterMode) {
            // Select all images
            // @ts-ignore
            targets = canvas.getObjects().filter(obj => obj.type === 'image');
        }

        if (targets.length === 0) return;

        import("fabric").then((mod) => {
            // @ts-ignore
            const filters = mod.filters;
            // @ts-ignore
            const FilterClass = filters[filterName];

            if (!FilterClass) return;

            targets.forEach(target => {
                // @ts-ignore
                const existingFilterIndex = target.filters.findIndex(f => f.type === filterName);

                if (existingFilterIndex > -1) {
                    // @ts-ignore
                    const filter = target.filters[existingFilterIndex];
                    // @ts-ignore
                    filter[filterName.toLowerCase()] = value;
                } else {
                    const filter = new FilterClass({
                        [filterName.toLowerCase()]: value
                    });
                    // @ts-ignore
                    target.filters.push(filter);
                }
                // @ts-ignore
                target.applyFilters();
            });

            canvas.requestRenderAll();
        });
    }, [canvas, isGlobalFilterMode]);

    const applyPreset = useCallback((val: string) => {
        if (!canvas) return;

        // Parse input: could be "presetId" OR "intensity-0.5"
        let presetId = activePresetId;
        let intensity = filterIntensity;

        if (val.startsWith('intensity-')) {
            intensity = parseFloat(val.split('-')[1]);
            setFilterIntensity(intensity);
        } else {
            presetId = val;
            setActivePresetId(presetId);
            intensity = 1; // Reset intensity on new preset? Or keep? User usually wants 100% on switch.
            setFilterIntensity(1);
        }

        let targets: FabricObject[] = [];
        const active = canvas.getActiveObject();

        // @ts-ignore
        if (!isGlobalFilterMode && active && active.type === 'image') {
            targets = [active];
        } else if (isGlobalFilterMode) {
            // @ts-ignore
            targets = canvas.getObjects().filter(obj => obj.type === 'image');
        }

        if (targets.length === 0) return;

        import("fabric").then((mod) => {
            // @ts-ignore
            const fabricFilters = mod.filters;

            import("../utils/filters/presets").then(({ FILTER_PRESETS }) => {
                const preset = FILTER_PRESETS.find(p => p.id === presetId);
                // If preset is 'none', we clear. If preset not found (and not 'none'), return.
                if (!preset && presetId !== 'none') return;

                targets.forEach(target => {
                    // Identify types added by this preset to prevent duplication/stacking
                    const presetTypes = preset
                        ? preset.filters.map(f => f.type === 'AppBrightness' ? 'Brightness' : f.type)
                        : [];

                    // 1. Clear existing ColorMatrix filters AND any filters that this preset controls
                    // @ts-ignore
                    target.filters = target.filters.filter((f: any) => {
                        return f.type !== 'ColorMatrix' && !presetTypes.includes(f.type);
                    });

                    // 2. Apply new filters
                    if (presetId === 'none') {
                        // @ts-ignore
                        target.filters = [];
                    } else if (preset) {
                        preset.filters.forEach(filterConfig => {
                            const filterType = filterConfig.type;
                            const fabricType = filterType === 'AppBrightness' ? 'Brightness' : filterType;
                            // @ts-ignore
                            const FilterClass = fabricFilters[fabricType];
                            if (FilterClass) {
                                let options = { ...filterConfig.options };

                                // APPLY INTENSITY logic
                                if (filterType === 'ColorMatrix' && options.matrix) {
                                    // Interpolate Matrix: Identity + (Target - Identity) * intensity
                                    const identity = [
                                        1, 0, 0, 0, 0,
                                        0, 1, 0, 0, 0,
                                        0, 0, 1, 0, 0,
                                        0, 0, 0, 1, 0
                                    ];
                                    const target = options.matrix as number[];
                                    const interpolated = target.map((v, i) => {
                                        const idVal = identity[i];
                                        return idVal + (v - idVal) * intensity;
                                    });
                                    options.matrix = interpolated;
                                } else {
                                    // General scaling for numeric options (Brightness, Contrast, etc)
                                    // We iterate all keys to find numbers and scale them
                                    Object.keys(options).forEach(key => {
                                        if (typeof options[key] === 'number') {
                                            options[key] = options[key] * intensity;
                                        }
                                    });
                                }

                                const filterInstance = new FilterClass(options);
                                // @ts-ignore
                                target.filters.push(filterInstance);
                            }
                        });
                    }
                    // @ts-ignore
                    target.applyFilters();
                    // @ts-ignore
                    canvas.fire('object:modified', { target: target });
                });

                canvas.requestRenderAll();
            });
        });
    }, [canvas, isGlobalFilterMode, activePresetId, filterIntensity]);


    const download = useCallback((options: { format: 'png' | 'jpeg' | 'webp', quality: number, multiplier: number } = { format: 'png', quality: 1, multiplier: 2 }) => {
        if (!canvas) return;

        const { format, quality, multiplier } = options;

        const dataURL = canvas.toDataURL({
            format,
            quality,
            multiplier
        });

        const link = document.createElement('a');
        link.download = `snapify-export-${Date.now()}.${format}`;
        link.href = dataURL;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [canvas]);

    const [canvasSize, setCanvasSize] = useState({ width: 1920, height: 1080 });
    const [zoom, setZoom] = useState(0.75);
    const [canvasBackgroundColor, setCanvasBackgroundColor] = useState<string | null>('#ffffff');

    // Set initial zoom for mobile
    useEffect(() => {
        if (typeof window !== 'undefined' && window.innerWidth < 768) {
            setZoom(0.95);
        }
    }, []);

    const updateBackgroundColor = useCallback((color: string | null) => {
        if (!canvas) return;

        // Update state
        setCanvasBackgroundColor(color);

        // Update Fabric Canvas
        // If color is null, we set it to transparent string or null (depends on fabric version, usually null/transparent works)
        // Fabric.js: backgroundColor can be string or objects
        // @ts-ignore
        canvas.backgroundColor = color;
        canvas.requestRenderAll();
    }, [canvas]);

    const resizeCanvas = useCallback((width: number, height: number) => {
        if (!canvas) return;

        // Calculate safe height for mobile
        const isMobile = window.innerWidth < 768;
        // Header (56px) + Bottom Bar (64px) + Safe Area ~ 20px = 140px offset
        const finalHeight = isMobile ? height - 120 : height;

        canvas.setDimensions({ width, height: finalHeight });
        setCanvasSize({ width, height: finalHeight });
        canvas.requestRenderAll();
        // Reset zoom to fit new size
        // setZoom(0.75);
    }, [canvas]);

    const fitToImage = useCallback((target?: FabricObject) => {
        if (!canvas) return;

        let targetImage = target;

        if (!targetImage) {
            const active = canvas.getActiveObject();
            // @ts-ignore
            if (active && active.type === 'image') {
                targetImage = active;
            } else {
                const objects = canvas.getObjects();
                // @ts-ignore
                targetImage = objects.find(obj => obj.type === 'image');
            }
        }

        if (!targetImage) {
            return;
        }

        // @ts-ignore
        if (targetImage.type === 'image') {
            // Get formatted dimensions
            // @ts-ignore
            const width = targetImage.getScaledWidth();
            // @ts-ignore
            const height = targetImage.getScaledHeight();

            // Resize canvas
            canvas.setDimensions({ width, height });
            setCanvasSize({ width, height });

            // Center image
            targetImage.set({
                left: width / 2,
                top: height / 2,
                originX: 'center',
                originY: 'center'
            });
            targetImage.setCoords();

            canvas.requestRenderAll();
        }
    }, [canvas]);



    const centerActiveObject = useCallback(() => {
        if (!canvas) return;
        const active = canvas.getActiveObject();
        if (!active) return;

        // Reset rotation
        // @ts-ignore
        active.rotate(0);

        // Center object
        canvas.centerObject(active);

        // Update coordinates
        // @ts-ignore
        active.setCoords();

        canvas.requestRenderAll();
        // @ts-ignore
        canvas.fire('object:modified', { target: active });
    }, [canvas]);

    const deleteObject = useCallback((object: FabricObject) => {
        if (!canvas || !object) return;
        canvas.remove(object);
        if (canvas.getActiveObject() === object) {
            canvas.discardActiveObject();
        }
        canvas.requestRenderAll();
    }, [canvas]);

    // State for unsaved changes
    const [isDirty, setIsDirty] = useState(false);

    // Monitor canvas changes
    useEffect(() => {
        if (!canvas) return;

        const markDirty = () => setIsDirty(true);

        canvas.on('object:added', markDirty);
        canvas.on('object:modified', markDirty);
        canvas.on('object:removed', markDirty);
        // Note: Filter applications fire object:modified usually, or we manually call it

        return () => {
            canvas.off('object:added', markDirty);
            canvas.off('object:modified', markDirty);
            canvas.off('object:removed', markDirty);
        };
    }, [canvas]);

    // Prevent closing/reloading if dirty
    useEffect(() => {
        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            if (isDirty) {
                e.preventDefault();
                e.returnValue = ''; // Universal legacy method
                return ''; // Modern method
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [isDirty]);

    const scaleObject = useCallback((scaleFactor: number) => {
        if (!canvas) return;
        const active = canvas.getActiveObject();
        if (active) {
            // @ts-ignore
            active.scaleX = (active.scaleX || 1) * scaleFactor;
            // @ts-ignore
            active.scaleY = (active.scaleY || 1) * scaleFactor;
            // @ts-ignore
            active.setCoords();
            canvas.requestRenderAll();
        }
    }, [canvas]);

    // Check for mobile to disable controls
    useEffect(() => {
        if (!canvas) return;
        const isMobile = window.innerWidth < 768;

        const updateControls = () => {
            const objects = canvas.getObjects();
            objects.forEach((obj: any) => {
                // SKIP CROP RECT from mobile controls stripping
                // @ts-ignore
                if (obj.isCropRect) {
                    obj.setControlsVisibility({
                        tl: true, tr: true, bl: true, br: true,
                        ml: true, mr: true, mt: true, mb: true,
                        mtr: false // No rotation for crop usually
                    });
                    obj.cornerSize = 14; // Reduced from 30
                    return;
                }

                if (isMobile) {
                    obj.setControlsVisibility({
                        tl: false, tr: false, bl: false, br: false,
                        ml: false, mr: false, mt: false, mb: false,
                        mtr: true // Keep rotation
                    });
                    obj.cornerSize = 0; // Hide corners
                } else {
                    obj.setControlsVisibility({
                        tl: true, tr: true, bl: true, br: true,
                        ml: true, mr: true, mt: true, mb: true,
                        mtr: true
                    });
                    obj.cornerSize = 12;
                }
            });
            canvas.requestRenderAll();
        };

        updateControls();
        canvas.on('object:added', updateControls);
        return () => {
            canvas.off('object:added', updateControls);
        };
    }, [canvas]);

    return {
        canvas,
        initCanvas,
        layers,
        activeObject,
        addImage,
        addText,
        addRectangle,
        addCircle,
        addSticker,
        updateActiveObject,
        applyFilter,
        addCrop: startCrop,
        applyPreset,
        startCrop,
        performCrop,
        cancelCrop,
        isCropping,
        cropType,
        fitToImage,
        download,
        resizeCanvas,
        scaleObject,
        canvasSize,
        zoom,
        setZoom,
        moveUp,
        moveDown,
        isGlobalFilterMode,
        setIsGlobalFilterMode,
        deleteObject,
        isDirty,
        canvasBackgroundColor,
        setBackgroundColor: updateBackgroundColor,
        centerActiveObject
    };
};
