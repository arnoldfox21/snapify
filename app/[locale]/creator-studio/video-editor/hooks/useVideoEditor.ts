import { useState, useRef, useEffect } from 'react';

export interface VideoEditorState {
    videoSrc: string | null;
    videoFile: File | null;
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    videoDimensions: { width: number; height: number };
}

export const useVideoEditor = () => {
    const [state, setState] = useState<VideoEditorState & { isMuted: boolean }>({
        videoSrc: null,
        videoFile: null,
        isPlaying: false,
        isMuted: false,
        currentTime: 0,
        duration: 0,
        videoDimensions: { width: 0, height: 0 },
    });

    const videoRef = useRef<HTMLVideoElement>(null);

    const handleFileChange = (file: File) => {
        const url = URL.createObjectURL(file);
        setState(prev => ({
            ...prev,
            videoSrc: url,
            videoFile: file,
            currentTime: 0,
            isPlaying: false
        }));
    };

    const togglePlay = () => {
        if (!videoRef.current) return;
        if (state.isPlaying) {
            videoRef.current.pause();
        } else {
            videoRef.current.play();
        }
        setState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
    };

    const toggleMute = () => {
        if (!videoRef.current) return;
        videoRef.current.muted = !state.isMuted;
        setState(prev => ({ ...prev, isMuted: !prev.isMuted }));
    };

    const handleTimeUpdate = () => {
        if (!videoRef.current) return;
        setState(prev => ({ ...prev, currentTime: videoRef.current!.currentTime }));
    };

    const handleLoadedMetadata = () => {
        if (!videoRef.current) return;
        setState(prev => ({
            ...prev,
            duration: videoRef.current!.duration,
            videoDimensions: {
                width: videoRef.current!.videoWidth,
                height: videoRef.current!.videoHeight
            }
        }));
    };

    const handleSeek = (time: number) => {
        if (!videoRef.current) return;
        videoRef.current.currentTime = time;
        setState(prev => ({ ...prev, currentTime: time }));
    };

    // Cleanup URL on unmount
    useEffect(() => {
        return () => {
            if (state.videoSrc) {
                URL.revokeObjectURL(state.videoSrc);
            }
        };
    }, []);

    return {
        ...state,
        videoUrl: state.videoSrc, // Alias for page.tsx
        videoRef: videoRef, // Keep original ref object
        handleVideoRef: videoRef, // Alias if needed, but page.tsx used it as ref prop
        handleFileChange,
        togglePlay,
        toggleMute, // New
        handleTimeUpdate,
        handleLoadedMetadata,
        handleSeek
    };
};

