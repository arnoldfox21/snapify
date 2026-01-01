import React, { useEffect, useRef } from 'react';

interface VideoPreviewProps {
    src: string;
    videoRef: React.RefObject<HTMLVideoElement | null>;
    onTimeUpdate: () => void;
    onLoadedMetadata: () => void;
    isPlaying: boolean;
    isMuted: boolean;
    playbackSpeed?: number;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({
    src,
    videoRef,
    onTimeUpdate,
    onLoadedMetadata,
    isPlaying,
    isMuted,
    playbackSpeed = 1,
}) => {
    const internalRef = useRef<HTMLVideoElement>(null);
    const effectiveRef = (videoRef as React.RefObject<HTMLVideoElement>) || internalRef;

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

    return (
        <video
            ref={effectiveRef}
            src={src}
            className="w-full h-full object-contain"
            onTimeUpdate={onTimeUpdate}
            onLoadedMetadata={onLoadedMetadata}
            playsInline
            muted={isMuted}
        />
    );
};
