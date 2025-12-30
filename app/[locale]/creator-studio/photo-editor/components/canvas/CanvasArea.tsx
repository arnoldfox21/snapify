import React, { LegacyRef } from "react";



export const CanvasArea = ({ zoom, onZoomChange, onPinchObject, activeObject }: {
    zoom: number,
    onZoomChange?: (zoom: number) => void
    onPinchObject?: (scaleFactor: number) => void
    activeObject?: any
}) => {

    // Pinch Zoom Logic
    const touchStartDist = React.useRef<number>(0);
    const startZoom = React.useRef<number>(1);
    // Track pinch for object
    const startObjectScale = React.useRef<number>(1);

    const handleTouchStart = (e: React.TouchEvent) => {
        if (e.touches.length === 2) {
            const dist = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
            touchStartDist.current = dist;

            if (activeObject && onPinchObject) {
                // Object Scaling Mode
                startObjectScale.current = activeObject.scaleX || 1;
            } else {
                // Canvas Zoom Mode
                startZoom.current = zoom;
            }
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (e.touches.length === 2) {
            const dist = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );

            if (touchStartDist.current <= 0) return;

            const delta = dist / touchStartDist.current;

            if (activeObject && onPinchObject) {
                // Scale Object
                // Prevent extreme scaling
                if (delta > 0.1 && delta < 10) {
                    onPinchObject(delta);
                }
            } else if (onZoomChange) {
                // Zoom Canvas
                // Damping factor: reduce sensitivity by making delta closer to 1
                const dampedDelta = 1 + (delta - 1) * 0.5;
                const newZoom = Math.min(Math.max(startZoom.current * dampedDelta, 0.1), 5); // Limit zoom 0.1x to 5x
                onZoomChange(newZoom);
            }
        }
    };

    return (
        <div
            className="flex-1 bg-muted/30 relative overflow-hidden flex items-center justify-center p-0 bg-grid-pattern dark:bg-grid-pattern-dark touch-none"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
        >
            <div
                className="shadow-2xl shadow-black/20 dark:shadow-black/50 transition-transform duration-75 origin-center bg-white will-change-transform"
                style={{ transform: `scale(${zoom})` }}
            >
                <canvas id="fabric-canvas" />
            </div>
        </div>
    );
};
