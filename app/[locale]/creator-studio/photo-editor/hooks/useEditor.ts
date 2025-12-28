import { useState, useCallback } from "react";
// @ts-ignore
import type { Canvas, FabricImage, FabricObject } from "fabric";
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
                    styleObject(imgInstance);

                    const maxWidth = canvas.width! * 0.8;
                    if (imgInstance.width! > maxWidth) {
                        imgInstance.scaleToWidth(maxWidth);
                    }

                    canvas.add(imgInstance);
                    canvas.centerObject(imgInstance);
                    canvas.setActiveObject(imgInstance);
                });
            };
        };
        reader.readAsDataURL(file);
    }, [canvas]);


    const addText = useCallback(() => {
        if (!canvas) return;
        import("fabric").then((mod) => {
            const IText = mod.IText;
            const text = new IText("Tap to edit", {
                left: 100,
                top: 100,
                fontFamily: "Arial",
                fill: "#000000",
                fontSize: 40
            });
            styleObject(text);
            canvas.add(text);
            canvas.setActiveObject(text);
        });
    }, [canvas]);

    const addRectangle = useCallback(() => {
        if (!canvas) return;
        import("fabric").then((mod) => {
            const Rect = mod.Rect;
            const rect = new Rect({
                left: 100,
                top: 100,
                fill: '#ff0000',
                width: 100,
                height: 100
            });
            styleObject(rect);
            canvas.add(rect);
            canvas.setActiveObject(rect);
        });
    }, [canvas]);

    const addCircle = useCallback(() => {
        if (!canvas) return;
        import("fabric").then((mod) => {
            const Circle = mod.Circle;
            const circle = new Circle({
                left: 150,
                top: 150,
                fill: '#00ff00',
                radius: 50
            });
            styleObject(circle);
            canvas.add(circle);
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
    }, [canvas]);

    const addCrop = useCallback(() => {
        if (!canvas) return;
        const active = canvas.getActiveObject();
        if (!active) {
            // If no object selected, maybe crop canvas? For now, just return or toast.
            return;
        }

        if (!active) {
            return;
        }

        // @ts-ignore
        if (active.type === 'image') {
            import("fabric").then((mod) => {
                const Rect = mod.Rect;

                // @ts-ignore
                if (active.clipPath) {
                    // @ts-ignore
                    active.clipPath = null;
                } else {
                    const size = Math.min(active.width!, active.height!);
                    const clipRect = new Rect({
                        left: -size / 2,
                        top: -size / 2,
                        width: size,
                        height: size,
                    });
                    // @ts-ignore
                    active.clipPath = clipRect;
                }
                active.dirty = true;
                canvas.requestRenderAll();
            });
        }
    }, [canvas]);

    const applyFilter = useCallback((filterName: string, value: number) => {
        if (!canvas) return;
        const active = canvas.getActiveObject();

        // @ts-ignore
        if (!active || active.type !== 'image') {
            return;
        }

        import("fabric").then((mod) => {
            // @ts-ignore
            const filters = mod.filters;
            // @ts-ignore
            const FilterClass = filters[filterName];

            if (!FilterClass) {
                return;
            }

            if (!FilterClass) {
                return;
            }

            // @ts-ignore
            const existingFilterIndex = active.filters.findIndex(f => f.type === filterName);

            if (existingFilterIndex > -1) {
                // @ts-ignore
                const filter = active.filters[existingFilterIndex];
                // @ts-ignore
                filter[filterName.toLowerCase()] = value;
            } else {
                const filter = new FilterClass({
                    [filterName.toLowerCase()]: value
                });
                // @ts-ignore
                active.filters.push(filter);
            }

            // @ts-ignore
            active.applyFilters();
            canvas.requestRenderAll();
        });
    }, [canvas]);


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

    const resizeCanvas = useCallback((width: number, height: number) => {
        if (!canvas) return;
        canvas.setDimensions({ width, height });
        setCanvasSize({ width, height });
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

    const deleteObject = useCallback((object: FabricObject) => {
        if (!canvas || !object) return;
        canvas.remove(object);
        if (canvas.getActiveObject() === object) {
            canvas.discardActiveObject();
        }
        canvas.requestRenderAll();
    }, [canvas]);

    // Update state if canvas changes (though init is fixed)

    return {
        canvas,
        initCanvas,
        layers,
        activeObject,
        addImage,
        addText,
        addRectangle,
        addCircle,
        updateActiveObject,
        applyFilter,
        addCrop,
        fitToImage,
        download,
        resizeCanvas,
        canvasSize,
        zoom,
        setZoom,
        moveUp,
        moveDown,
        deleteObject
    };
};
