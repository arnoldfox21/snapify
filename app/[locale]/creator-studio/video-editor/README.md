# Snapify Video Editor (Foundation)

This module provides the core foundation for a browser-based video editor.
It allows users to upload a video, preview it, and see a transparent canvas overlay (powered by Konva) for future editing capabilities.

## Structure

- **page.tsx**: Entry point. Manages high-level layout and conditional rendering.
- **hooks/useVideoEditor.ts**: Core hook managing video state (src, playing, time, dimensions).
- **components/VideoPreview.tsx**: Handles the HTML5 `<video>` element and basic playback controls.
- **components/EditorCanvas.tsx**: Handles the `react-konva` stage. It overlays perfectly on top of the video using absolute positioning.
- **styles/editor.css**: Essential CSS for centering and layering the canvas over the video.

## Features (Implemented)
- [x] Video Upload (MP4/WebM)
- [x] Play/Pause Control
- [x] Automatic Dimension Sync
- [x] Canvas Overlay (Konva)

## Future Roadmap (Not Implemented)
- [ ] Timeline Interface
- [ ] Text & Sticker Layers
- [ ] Export / Rendering (FFmpeg)
- [ ] Audio Mixing
