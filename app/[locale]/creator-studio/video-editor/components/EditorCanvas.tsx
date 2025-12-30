'use client';
import React from 'react';
import { Stage, Layer, Rect, Text } from 'react-konva';

interface EditorCanvasProps {
    width: number;
    height: number;
}

export const EditorCanvas: React.FC<EditorCanvasProps> = ({ width, height }) => {
    if (width === 0 || height === 0) return null;

    return (
        <div className="konva-container" style={{ width, height }}>
            <Stage width={width} height={height}>
                <Layer>
                    {/* Placeholder content to verify canvas is working */}
                    <Text
                        text="Canvas Overlay"
                        x={20}
                        y={20}
                        fontSize={24}
                        fill="white"
                        shadowColor="black"
                        shadowBlur={5}
                    />
                    <Rect
                        x={20}
                        y={60}
                        width={100}
                        height={50}
                        stroke="red"
                        strokeWidth={2}
                    />
                </Layer>
            </Stage>
        </div>
    );
};
