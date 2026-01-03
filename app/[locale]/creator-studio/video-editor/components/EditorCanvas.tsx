'use client';
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Stage, Layer, Text, Transformer, Image as KonvaImage } from 'react-konva';
import Konva from 'konva';
import { Layer as EditorLayer, TextLayer, StickerLayer } from '../hooks/editorTypes';

const URLImage = ({ src, ...props }: any) => {
    const [image, setImage] = useState<HTMLImageElement | null>(null);
    useEffect(() => {
        const img = new window.Image();
        img.src = src;
        img.crossOrigin = 'Anonymous';
        img.onload = () => setImage(img);
    }, [src]);
    return <KonvaImage image={image || undefined} {...props} />;
};

interface EditorCanvasProps {
    width: number;
    height: number;
    layers: Record<string, EditorLayer>;
    layerOrder: string[];
    onUpdateLayer: (id: string, updates: Partial<EditorLayer>) => void;
    selectedLayerId: string | null;
    onSelectLayer: (id: string | null) => void;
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
    currentTime: number;
}

const EditorCanvasComponent: React.FC<EditorCanvasProps> = ({
    width,
    height,
    layers,
    layerOrder,
    onUpdateLayer,
    selectedLayerId,
    onSelectLayer,
    filters,
    scale = 1,
    onEmptyClick,
    currentTime,
}) => {
    const stageRef = useRef<any>(null);
    const transformerRef = useRef<any>(null);

    // ... (keep refs)

    // Update transformer when selection changes
    useEffect(() => {
        if (transformerRef.current && stageRef.current) {
            const stage = stageRef.current;
            const selectedNode = selectedLayerId ? stage.findOne(`#${selectedLayerId}`) : null;

            if (selectedNode) {
                transformerRef.current.nodes([selectedNode]);
                transformerRef.current.getLayer().batchDraw();
            } else {
                transformerRef.current.nodes([]);
            }
        }
    }, [selectedLayerId]);

    // Handle drag end
    const handleDragEnd = useCallback((e: Konva.KonvaEventObject<DragEvent>, id: string) => {
        const node = e.target;
        onUpdateLayer(id, {
            x: node.x(),
            y: node.y(),
        } as any);
    }, [onUpdateLayer]);

    // Handle transform end
    const handleTransformEnd = useCallback((e: Konva.KonvaEventObject<Event>, id: string) => {
        const node = e.target as any;
        const scaleX = node.scaleX();
        // ... (keep rest)
        const scaleY = node.scaleY();

        // Reset scale and update font size
        node.scaleX(1);
        node.scaleY(1);

        const currentLayer = layers[id];
        if (currentLayer?.type === 'text') {
            onUpdateLayer(id, {
                style: {
                    ...currentLayer.style,
                    fontSize: Math.max(12, node.fontSize() * scaleX),
                },
                rotation: node.rotation(),
            } as any);
        } else {
            // General Update
            onUpdateLayer(id, {
                scaleX: scaleX,
                scaleY: scaleY,
                rotation: node.rotation()
            } as any);
        }

    }, [onUpdateLayer, layers]);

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
                        onSelectLayer(null);
                        onEmptyClick?.();
                    }
                }}
                onTap={(e) => {
                    // Deselect when tapping on empty stage
                    if (e.target === e.target.getStage()) {
                        onSelectLayer(null);
                        onEmptyClick?.();
                    }
                }}
            >
                <Layer>
                    {layerOrder.map((layerId) => {
                        const layer = layers[layerId];
                        if (!layer || !layer.isVisible) return null;

                        // Check if visible at current time
                        if (currentTime < layer.startTime || currentTime >= layer.startTime + layer.duration) {
                            return null;
                        }

                        if (layer.type === 'text') {
                            const textLayer = layer as TextLayer;
                            return (
                                <Text
                                    key={layer.id}
                                    id={layer.id}
                                    x={textLayer.x}
                                    y={textLayer.y}
                                    text={textLayer.content}
                                    fontSize={textLayer.style.fontSize}
                                    fontFamily={textLayer.style.fontFamily}
                                    fontStyle={`${textLayer.style.fontWeight}`}
                                    fill={textLayer.style.fill}
                                    opacity={textLayer.opacity}
                                    rotation={textLayer.rotation}
                                    draggable={!layer.isLocked}
                                    dragBoundFunc={(pos) => {
                                        return {
                                            x: Math.max(0, Math.min(width, pos.x)),
                                            y: Math.max(0, Math.min(height, pos.y)),
                                        };
                                    }}
                                    onDragEnd={(e) => handleDragEnd(e, layer.id)}
                                    onTransformEnd={(e) => handleTransformEnd(e, layer.id)}
                                    onClick={(e) => {
                                        e.cancelBubble = true;
                                        onSelectLayer(layer.id);
                                    }}
                                    onTap={(e) => {
                                        e.cancelBubble = true;
                                        onSelectLayer(layer.id);
                                    }}
                                    onDragStart={() => onSelectLayer(layer.id)}
                                    shadowColor={textLayer.style.shadowColor || "rgba(0, 0, 0, 0.5)"}
                                    shadowBlur={textLayer.style.shadowBlur || 0}
                                    padding={10}
                                />
                            );
                        } else if (layer.type === 'sticker') {
                            const stickerLayer = layer as StickerLayer;
                            return (
                                <URLImage
                                    key={layer.id}
                                    id={layer.id}
                                    src={stickerLayer.url}
                                    x={stickerLayer.x}
                                    y={stickerLayer.y}
                                    opacity={stickerLayer.opacity}
                                    rotation={stickerLayer.rotation}
                                    scaleX={stickerLayer.scaleX}
                                    scaleY={stickerLayer.scaleY}
                                    draggable={!layer.isLocked}
                                    dragBoundFunc={(pos: any) => ({
                                        x: Math.max(0, Math.min(width, pos.x)),
                                        y: Math.max(0, Math.min(height, pos.y)),
                                    })}
                                    onDragEnd={(e: any) => handleDragEnd(e, layer.id)}
                                    onTransformEnd={(e: any) => handleTransformEnd(e, layer.id)}
                                    onClick={(e: any) => {
                                        e.cancelBubble = true;
                                        onSelectLayer(layer.id);
                                    }}
                                    onTap={(e: any) => {
                                        e.cancelBubble = true;
                                        onSelectLayer(layer.id);
                                    }}
                                    onDragStart={() => onSelectLayer(layer.id)}
                                />
                            );
                        }
                        return null;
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
