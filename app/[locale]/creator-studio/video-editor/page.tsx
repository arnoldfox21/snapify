"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useVideoEditor, TimelineTrack } from "./hooks/useVideoEditor";
import { VideoWelcomeScreen } from "./components/layout/VideoWelcomeScreen";
import { DesktopVideoEditor } from "./components/layout/DesktopVideoEditor";
import { MobileVideoEditor } from "./components/layout/MobileVideoEditor";
import { AnimatePresence, motion } from "framer-motion";

export default function VideoEditorPage() {
    const [isMobile, setIsMobile] = useState(false);

    // Initialize video editor state
    const videoState = useVideoEditor();

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Create initial timeline tracks when video is loaded
    const timelineTracks = useMemo<TimelineTrack[]>(() => {
        if (!videoState.videoUrl) return [];

        const tracks: TimelineTrack[] = [
            {
                id: 'main-video',
                type: 'video',
                name: 'Main Video',
                clips: [
                    {
                        id: 'video-main',
                        type: 'video',
                        name: 'Video Track',
                        startTime: 0,
                        duration: videoState.duration || 0,
                        color: '#ef4444',
                        layerId: 'videotrack-placeholder' // Main video doesn't have a layer yet in this system, or we mock it
                    }
                ],
            }
        ];

        videoState.textLayers.forEach((layer, index) => {
            tracks.push({
                id: `text-${layer.id}`,
                type: 'text',
                name: `Text ${index + 1}`,
                clips: [
                    {
                        id: layer.id,
                        type: 'text',
                        name: layer.content,
                        startTime: layer.startTime,
                        duration: layer.duration,
                        layerId: layer.id
                    }
                ],
            });
        });

        // Ensure video tracks are always first
        return tracks.sort((a, b) => {
            if (a.type === 'video' && b.type !== 'video') return -1;
            if (a.type !== 'video' && b.type === 'video') return 1;
            return 0;
        });
    }, [videoState.videoUrl, videoState.duration, videoState.textLayers]);

    const handleExport = useCallback(() => {
        if (typeof window !== 'undefined') {
            alert("Export functionality coming soon! This will use FFmpeg to render your video with all effects and overlays.");
        }
    }, []);

    return (
        <>
            <AnimatePresence mode="wait">
                {!videoState.videoUrl && (
                    <VideoWelcomeScreen key="welcome" onUpload={videoState.handleFileChange} />
                )}
            </AnimatePresence>

            {videoState.videoUrl && (
                <motion.div
                    key="editor"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full w-full"
                >
                    {isMobile ? (
                        <MobileVideoEditor
                            videoState={videoState}
                            timelineTracks={timelineTracks}
                            onExport={handleExport}
                        />
                    ) : (
                        <DesktopVideoEditor
                            videoState={videoState}
                            timelineTracks={timelineTracks}
                            onExport={handleExport}
                        />
                    )}
                </motion.div>
            )}
        </>
    );
}
