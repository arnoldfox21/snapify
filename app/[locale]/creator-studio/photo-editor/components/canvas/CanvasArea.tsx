import React, { LegacyRef } from "react";



export const CanvasArea = ({ zoom, onZoomChange, onPinchObject, activeObject, canvasBackgroundColor }: {
    zoom: number,
    onZoomChange?: (zoom: number) => void
    onPinchObject?: (scaleFactor: number) => void
    activeObject?: any
    canvasBackgroundColor?: string | null
}) => {

    // Pinch Zoom Logic
    const touchStartDist = React.useRef<number>(0);
    const startZoom = React.useRef<number>(1);
    const lastProcessedDist = React.useRef<number>(0);
    // Track pinch for object
    const startObjectScale = React.useRef<number>(1);

    const handleTouchStart = (e: React.TouchEvent) => {
        if (e.touches.length === 2) {
            const dist = Math.hypot(
                e.touches[0].clientX - e.touches[1].clientX,
                e.touches[0].clientY - e.touches[1].clientY
            );
            touchStartDist.current = dist;
            lastProcessedDist.current = dist;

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

            // Noise filter: Ignore small movements (< 2px) to prevent jitter
            if (activeObject && onPinchObject) {
                // For objects, we usually want finer control, but a small threshold helps too
                if (Math.abs(dist - lastProcessedDist.current) < 5) return;
            } else {
                // For zoom, stricter filter
                if (Math.abs(dist - lastProcessedDist.current) < 5) return;
            }
            lastProcessedDist.current = dist;

            const delta = dist / touchStartDist.current;

            if (activeObject && onPinchObject) {
                // Scale Object
                // Prevent extreme scaling
                if (delta > 0.1 && delta < 10) {
                    onPinchObject(delta);
                }
            } else if (onZoomChange) {
                // Zoom Canvas
                // Damping factor - reduced to 0.05 for very smooth/slow zooming
                const dampedDelta = 1 + (delta - 1) * 0.05;
                const newZoom = Math.min(Math.max(startZoom.current * dampedDelta, 0.1), 5);
                onZoomChange(newZoom);
            }
        }
    };

    return (
        <div
            className="flex-1 bg-muted/30 relative overflow-hidden flex items-start md:items-center justify-center p-0 bg-grid-pattern dark:bg-grid-pattern-dark touch-none"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
        >
            <div
                className="shadow-2xl shadow-black/20 dark:shadow-black/50 transition-transform duration-75 origin-center will-change-transform"
                style={{
                    transform: `scale(${zoom})`,
                    backgroundColor: canvasBackgroundColor || 'white',
                    backgroundImage: !canvasBackgroundColor ?
                        `conic-gradient(#e5e7eb 90deg, transparent 90deg 180deg, #e5e7eb 180deg 270deg, transparent 270deg)`
                        : 'none',
                    backgroundSize: !canvasBackgroundColor ? '20px 20px' : 'auto',
                    backgroundPosition: 'center',
                    boxShadow: !canvasBackgroundColor ? '0 0 0 1px #e5e7eb' : undefined // subtle border for transparent
                }}
            >
                <canvas id="fabric-canvas" />
            </div>
        </div>
    );
};
