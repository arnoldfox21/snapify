import { useState, useEffect, useCallback } from "react";
// @ts-ignore
import type { Canvas, FabricObject } from "fabric";

export const useLayers = (canvas: Canvas | null) => {
    const [layers, setLayers] = useState<FabricObject[]>([]);
    const [activeObject, setActiveObject] = useState<FabricObject | null>(null);

    const updateLayers = useCallback(() => {
        if (!canvas) return;
        const objects = canvas.getObjects();
        setLayers([...objects].reverse());
    }, [canvas]);

    const updateActiveObject = useCallback(() => {
        if (!canvas) return;
        const active = canvas.getActiveObject();
        setActiveObject(active || null);
    }, [canvas]);

    useEffect(() => {
        if (!canvas) return;

        canvas.on("object:added", updateLayers);
        canvas.on("object:removed", updateLayers);
        canvas.on("object:modified", updateLayers);

        canvas.on("selection:created", updateActiveObject);
        canvas.on("selection:updated", updateActiveObject);
        canvas.on("selection:cleared", updateActiveObject);

        return () => {
            canvas.off("object:added", updateLayers);
            canvas.off("object:removed", updateLayers);
            canvas.off("object:modified", updateLayers);

            canvas.off("selection:created", updateActiveObject);
            canvas.off("selection:updated", updateActiveObject);
            canvas.off("selection:cleared", updateActiveObject);
        };
    }, [canvas, updateLayers, updateActiveObject]);

    const moveUp = useCallback((object: FabricObject) => {
        if (!canvas) return;
        // @ts-ignore
        if (typeof object.bringForward === 'function') {
            // @ts-ignore
            object.bringForward();
        } else if (typeof (canvas as any).bringForward === 'function') {
            // @ts-ignore
            (canvas as any).bringForward(object);
        } else if (typeof (canvas as any).bringObjectForward === 'function') {
            // @ts-ignore
            (canvas as any).bringObjectForward(object);
        }
        canvas.requestRenderAll();
        updateLayers();
    }, [canvas, updateLayers]);

    const moveDown = useCallback((object: FabricObject) => {
        if (!canvas) return;
        // @ts-ignore
        if (typeof object.sendBackwards === 'function') {
            // @ts-ignore
            object.sendBackwards();
        } else if (typeof (canvas as any).sendBackwards === 'function') {
            // @ts-ignore
            (canvas as any).sendBackwards(object);
        } else if (typeof (canvas as any).sendObjectBackwards === 'function') {
            // @ts-ignore
            (canvas as any).sendObjectBackwards(object);
        }
        canvas.requestRenderAll();
        updateLayers();
    }, [canvas, updateLayers]);

    return {
        layers,
        activeObject,
        setLayers,
        moveUp,
        moveDown
    };
};
