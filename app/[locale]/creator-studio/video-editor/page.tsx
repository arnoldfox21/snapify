"use client";

import React, { useRef, useEffect } from "react";
import { useVideoEditor } from "./hooks/useVideoEditor";
import { EditorCanvas } from "./components/EditorCanvas";
import { VideoPreview } from "./components/VideoPreview";
import { VideoHeader } from "./components/layout/VideoHeader";
import { VideoToolbar } from "./components/layout/VideoToolbar";
import { EditorLayout } from "../photo-editor/components/layout/EditorLayout";
import "./styles/editor.css";
import { useTranslation } from "react-i18next";

import { VideoWelcomeScreen } from "./components/layout/VideoWelcomeScreen";

export default function VideoEditorPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const {
        videoUrl,
        handleFileChange,
        isPlaying,
        togglePlay,
        isMuted,
        toggleMute,
        currentTime,
        duration,
        handleTimeUpdate,
        handleLoadedMetadata,
        videoDimensions,
        handleVideoRef
    } = useVideoEditor();

    const { t } = useTranslation();

    const handleExport = () => {
        // Placeholder export logic
        alert("Export functionality coming soon!");
    };

    return (
        <>
            {!videoUrl && (
                <VideoWelcomeScreen onUpload={handleFileChange} />
            )}

            <EditorLayout
                header={
                    <VideoHeader
                        onExport={handleExport}
                        title={t('common:tool_details.video_editor.title', 'Video Editor')}
                    />
                }
                toolbar={
                    videoUrl ? (
                        <VideoToolbar
                            onUpload={handleFileChange}
                            isPlaying={isPlaying}
                            onTogglePlay={togglePlay}
                            isMuted={isMuted}
                            onToggleMute={toggleMute}
                        />
                    ) : null
                }
                canvas={
                    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center bg-black/90">
                        {videoUrl ? (
                            <div className="relative shadow-2xl overflow-hidden aspect-video max-h-[80vh] w-auto border border-white/10 rounded-lg">
                                {/* Video Layer */}
                                <VideoPreview
                                    src={videoUrl}
                                    isPlaying={isPlaying}
                                    isMuted={isMuted}
                                    onTimeUpdate={handleTimeUpdate}
                                    onLoadedMetadata={handleLoadedMetadata}
                                    videoRef={handleVideoRef}
                                />

                                {/* Canvas Overlay */}
                                <div className="absolute inset-0 pointer-events-none">
                                    <EditorCanvas
                                        width={videoDimensions.width}
                                        height={videoDimensions.height}
                                    />
                                </div>
                            </div>
                        ) : (
                            // Placeholder when no video but welcome screen is hidden (or if we want a blank starting point)
                            <div className="text-muted-foreground">Waiting for video...</div>
                        )}
                    </div>
                }
                propertiesStats={
                    videoUrl ? (
                        <div className="p-4 text-muted-foreground text-sm text-center">
                            Properties Panel (Coming Soon)
                        </div>
                    ) : null
                }
            />
        </>
    );
}
