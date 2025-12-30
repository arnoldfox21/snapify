import React from 'react';

interface VideoPreviewProps {
    src: string;
    videoRef: React.RefObject<HTMLVideoElement | null>;
    onTimeUpdate: () => void;
    onLoadedMetadata: () => void;
    isPlaying: boolean;
    isMuted: boolean;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({
    src,
    videoRef,
    onTimeUpdate,
    onLoadedMetadata,
    isPlaying,
    isMuted
}) => {
    if (!src) return null;

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            {/* Video Element */}
            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
            <video
                ref={videoRef}
                src={src}
                className="max-h-full max-w-full object-contain"
                onTimeUpdate={onTimeUpdate}
                onLoadedMetadata={onLoadedMetadata}
                muted={isMuted}
                controls={false}
            />
        </div>
    );
};

