import React, { useEffect, useRef } from 'react';

interface VideoPreviewProps {
    src: string;
    videoRef: React.Ref<HTMLVideoElement>;
    onTimeUpdate: () => void;
    onLoadedMetadata: () => void;
    isPlaying: boolean;
    isMuted: boolean;
    playbackSpeed?: number;
    filters?: {
        brightness: number;
        contrast: number;
        saturation: number;
        hue: number;
        blur: number;
        sepia: number;
        grayscale: number;
    };
    crop?: {
        x: number;
        y: number;
        width: number;
        height: number;
        rotation: number;
        scaleX: number;
        scaleY: number;
    };
}

export const VideoPreviewComponent: React.FC<VideoPreviewProps> = ({
    src,
    videoRef,
    onTimeUpdate,
    onLoadedMetadata,
    isPlaying,
    isMuted,
    playbackSpeed = 1,
    filters,
    crop,
}) => {
    // We need an internal ref to access the video element if the passed ref is a callback or null
    const internalRef = useRef<HTMLVideoElement>(null);

    // This is a bit tricky. We want to expose the video element via `videoRef` prop,
    // but also use it internally.
    useEffect(() => {
        const video = internalRef.current;
        if (!video) return;

        if (typeof videoRef === 'function') {
            videoRef(video);
        } else if (videoRef) {
            (videoRef as React.MutableRefObject<HTMLVideoElement | null>).current = video;
        }
    }, [videoRef]);

    const effectiveRef = internalRef;

    // Sync play/pause state
    useEffect(() => {
        const video = effectiveRef.current;
        if (!video) return;

        if (isPlaying) {
            video.play().catch(console.error);
        } else {
            video.pause();
        }
    }, [isPlaying, effectiveRef]);

    // Sync playback speed
    useEffect(() => {
        const video = effectiveRef.current;
        if (video) {
            video.playbackRate = playbackSpeed;
        }
    }, [playbackSpeed, effectiveRef]);

    // Sync muted state
    useEffect(() => {
        const video = effectiveRef.current;
        if (video) {
            video.muted = isMuted;
        }
    }, [isMuted, effectiveRef]);

    if (!src) return null;

    const filterStyle = filters ? `
        brightness(${filters.brightness}%)
        contrast(${filters.contrast}%)
        saturate(${filters.saturation}%)
        hue-rotate(${filters.hue}deg)
        blur(${filters.blur}px)
        sepia(${filters.sepia}%)
        grayscale(${filters.grayscale}%)
    `.trim() : undefined;

    // Crop Implementation
    // Default crop is x:0, y:0, width:100, height:100 (percentages)
    // If crop is different, we can simply apply scale and translate to simulate it within the container?
    // Actually, cropping usually means changing the visible area.
    // Let's assume the parent container constrains the view (it does, page.tsx has overflow-hidden).
    // So we just need to scale the video up and move it so the crop area fills the container?
    // NO, usually user wants to see the cropped video as the "result".
    // 
    // Let's implement a wrapper div that acts as the "viewport".
    const cropStyle = crop ? {
        width: `${crop.width}%`,
        height: `${crop.height}%`,
        transform: `translate(${crop.x}%, ${crop.y}%) rotate(${crop.rotation}deg) scale(${crop.scaleX}, ${crop.scaleY})`,
        transformOrigin: 'center center',
    } : { width: '100%', height: '100%' };

    // Actually, for a TRUE crop (masking), we want the video to be larger than the container if cropped.
    // Example: Crop to center 50%. Container 100x100. Video should be 200x200 and centered.
    // But crop is defined as "keep this part".
    // So we want to wrap the video in a div that represents the crop area.

    // Better strategy for "Preview":
    // Just render the video full size, but use `object-position` and wrap it?
    // Let's go with the TRANSFORM approach on the VIDEO itself.
    // If we want to show ONLY the crop area filling the parent:
    // scale = 100 / crop.width
    // translate = -crop.x, -crop.y (adjusted for scale)

    const scaleX = crop ? 100 / crop.width : 1;
    const scaleY = crop ? 100 / crop.height : 1;
    const translateX = crop ? -crop.x : 0;
    const translateY = crop ? -crop.y : 0;

    // Note: This logic assumes simply zooming into the crop area to fill the container.
    // Because container in page.tsx has strict aspect ratio of the ORIGINAL video.
    // If we crop, aspect ratio might change? No, usually crop maintains AR or we change container AR.
    // For now, let's keep it simple: The "Crop" just zooms in (Digital Zoom).

    const transformStyle = crop ? {
        transform: `scale(${scaleX * crop.scaleX}, ${scaleY * crop.scaleY}) translate(${translateX}%, ${translateY}%)`,
        transformOrigin: '0 0', // Crucial for top-left based pct math
        width: '100%',
        height: '100%',
    } : { width: '100%', height: '100%' };

    return (
        <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
            <video
                ref={effectiveRef}
                src={src}
                className="w-full h-full object-contain"
                onTimeUpdate={onTimeUpdate}
                onLoadedMetadata={onLoadedMetadata}
                playsInline
                muted={isMuted}
                style={{ filter: filterStyle, ...transformStyle }}
            />
        </div>
    );
};

export const VideoPreview = React.memo(VideoPreviewComponent);
