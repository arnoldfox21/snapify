import React, { LegacyRef } from "react";

interface CanvasAreaProps {
    containerRef: LegacyRef<HTMLDivElement>;
    zoom: number;
}

export const CanvasArea = ({ containerRef, zoom }: CanvasAreaProps) => {
    return (
        <div className="flex-1 bg-muted/30 relative overflow-auto flex items-start justify-center p-4 md:p-8 pt-10 md:pt-10 bg-grid-pattern dark:bg-grid-pattern-dark">
            <div
                ref={containerRef}
                className="shadow-2xl shadow-black/20 dark:shadow-black/50 transition-transform duration-200 origin-center bg-white"
                style={{ transform: `scale(${zoom})` }}
            >
                <canvas id="fabric-canvas" />
            </div>
        </div>
    );
};
