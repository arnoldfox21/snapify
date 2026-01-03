'use client';
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Stage, Layer, Text, Transformer } from 'react-konva';
import Konva from 'konva';
import { TextLayer } from '../hooks/useVideoEditor';

interface EditorCanvasProps {
    width: number;
    height: number;
    textLayers: TextLayer[];
    onUpdateTextLayer: (id: string, updates: Partial<TextLayer>) => void;
    selectedTextId: string | null;
    onSelectText: (id: string | null) => void;
    filters?: {
        brightness: number;
        contrast: number;
        saturation: number;
        hue: number;
        blur: number;
        sepia: number;
        grayscale: number;
    };
    scale?: number;
    onEmptyClick?: () => void;
}

const EditorCanvasComponent: React.FC<EditorCanvasProps> = ({
    width,
    height,
    textLayers,
    onUpdateTextLayer,
    selectedTextId,
    onSelectText,
    filters,
    scale = 1,
    onEmptyClick,
}) => {
    const stageRef = useRef<any>(null);
    const transformerRef = useRef<any>(null);

    // ... (keep refs)

    // Update transformer when selection changes
    useEffect(() => {
        // ... (keep useEffect)
        if (transformerRef.current && stageRef.current) {
            const stage = stageRef.current;
            const selectedNode = stage.findOne(`#${selectedTextId}`);

            if (selectedNode) {
                transformerRef.current.nodes([selectedNode]);
                transformerRef.current.getLayer().batchDraw();
            } else {
                transformerRef.current.nodes([]);
            }
        }
    }, [selectedTextId]);

    // ... (keep drag handlers)

    // Handle drag end
    const handleDragEnd = useCallback((e: Konva.KonvaEventObject<DragEvent>, id: string) => {
        const node = e.target;
        onUpdateTextLayer(id, {
            x: node.x(),
            y: node.y(),
        });
    }, [onUpdateTextLayer]);

    // Handle transform end
    const handleTransformEnd = useCallback((e: Konva.KonvaEventObject<Event>, id: string) => {
        const node = e.target as any;
        const scaleX = node.scaleX();
        // ... (keep rest)
        const scaleY = node.scaleY();

        // Reset scale and update font size
        node.scaleX(1);
        node.scaleY(1);

        onUpdateTextLayer(id, {
            fontSize: Math.max(12, node.fontSize() * scaleX),
            rotation: node.rotation(),
        });
    }, [onUpdateTextLayer]);

    if (width === 0 || height === 0) return null;

    return (
        <div
            className="konva-container"
            style={{
                width: '100%',
                height: '100%',
            }}
        >
            <Stage
                ref={stageRef}
                width={width * scale}
                height={height * scale}
                scaleX={scale}
                scaleY={scale}
                style={{
                    filter: filters ? `
                        brightness(${filters.brightness}%)
                        contrast(${filters.contrast}%)
                        saturate(${filters.saturation}%)
                        hue-rotate(${filters.hue}deg)
                        blur(${filters.blur}px)
                        sepia(${filters.sepia}%)
                        grayscale(${filters.grayscale}%)
                    `.trim() : undefined,
                }}
                onClick={(e) => {
                    // Deselect when clicking on empty stage
                    if (e.target === e.target.getStage()) {
                        onSelectText(null);
                        onEmptyClick?.();
                    }
                }}
                onTap={(e) => {
                    // Deselect when tapping on empty stage
                    if (e.target === e.target.getStage()) {
                        onSelectText(null);
                        onEmptyClick?.();
                    }
                }}
            >
                <Layer>
                    {textLayers
                        .filter(layer => layer.opacity > 0)
                        .map((layer) => {
                            const isSelected = selectedTextId === layer.id;

                            return (
                                <Text
                                    key={layer.id}
                                    id={layer.id}
                                    x={layer.x}
                                    y={layer.y}
                                    text={layer.text}
                                    fontSize={layer.fontSize}
                                    fontFamily={layer.fontFamily}
                                    fontStyle={layer.fontWeight}
                                    fill={layer.color}
                                    opacity={layer.opacity}
                                    rotation={layer.rotation}
                                    draggable
                                    dragBoundFunc={(pos) => {
                                        // Keep text within bounds
                                        return {
                                            x: Math.max(0, Math.min(width, pos.x)),
                                            y: Math.max(0, Math.min(height, pos.y)),
                                        };
                                    }}
                                    onDragEnd={(e) => handleDragEnd(e, layer.id)}
                                    onTransformEnd={(e) => handleTransformEnd(e, layer.id)}
                                    onClick={(e) => {
                                        e.cancelBubble = true;
                                        onSelectText(layer.id);
                                    }}
                                    onTap={(e) => {
                                        e.cancelBubble = true;
                                        onSelectText(layer.id);
                                    }}
                                    onDragStart={() => onSelectText(layer.id)}
                                    shadowColor="rgba(0, 0, 0, 0.5)"
                                    shadowBlur={4}
                                    shadowOffsetX={2}
                                    shadowOffsetY={2}
                                    padding={10}
                                />
                            );
                        })}

                    {/* Transformer for selected text */}
                    <Transformer
                        ref={transformerRef}
                        boundBoxFunc={(oldBox, newBox) => {
                            // Limit minimum size
                            if (newBox.width < 20 || newBox.height < 20) return oldBox;
                            return newBox;
                        }}
                        anchorSize={10}
                        borderStroke="#ffffff"
                        borderStrokeWidth={1}
                        anchorStroke="#ffffff"
                        anchorFill="#000000"
                        anchorCornerRadius={3}
                    />
                </Layer>
            </Stage>
        </div>
    );
};

export const EditorCanvas = React.memo(EditorCanvasComponent);
