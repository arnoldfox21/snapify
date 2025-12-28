import { useEffect, useState, useCallback, useRef } from "react";
// @ts-ignore
import type { Canvas } from "fabric";

export const useFabric = () => {
    const [canvas, setCanvas] = useState<Canvas | null>(null);
    const canvasRef = useRef<Canvas | null>(null);
    const containerRef = useRef<HTMLElement | null>(null);
    const initCalled = useRef(false);

    useEffect(() => {
        return () => {
            if (canvasRef.current) {
                canvasRef.current.dispose();
                canvasRef.current = null;
                setCanvas(null);
            }
        };
    }, []);

    const initCanvas = useCallback((container: HTMLElement) => {
        if (initCalled.current) return;
        initCalled.current = true;
        containerRef.current = container;

        import("fabric").then((fabricModule) => {
            const C = fabricModule.Canvas;

            if (!C) {
                console.error("Could not load fabric");
                initCalled.current = false;
                return;
            }

            const canvasElement = container.querySelector("canvas");
            if (!canvasElement) {
                initCalled.current = false;
                return;
            }

            // Double check if already initialized to be safe
            if (canvasRef.current) return;

            const newCanvas = new C(canvasElement, {
                width: 1920,
                height: 1080,
                backgroundColor: "#ffffff",
                preserveObjectStacking: true,
                selection: true,
                controlsAboveOverlay: true,
            });

            canvasRef.current = newCanvas;
            setCanvas(newCanvas);

            // Enhance Object Controls
            // @ts-ignore
            const ObjectProto = fabricModule.Object.prototype;
            ObjectProto.transparentCorners = false;
            ObjectProto.cornerColor = '#ffffff';
            ObjectProto.cornerStrokeColor = '#2563eb'; // Primary blue
            ObjectProto.borderColor = '#2563eb';
            ObjectProto.cornerSize = 12;
            ObjectProto.padding = 10;
            ObjectProto.cornerStyle = 'circle';
            ObjectProto.borderDashArray = [4, 4];

            canvasRef.current.requestRenderAll();
        });
    }, []);

    return {
        canvas,
        initCanvas
    };
};
