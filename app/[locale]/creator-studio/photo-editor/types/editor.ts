import { Canvas, FabricObject } from "fabric";

export type EditorMode = 'select' | 'pan' | 'crop' | 'text' | 'draw';

export interface EditorState {
    zoom: number;
    activeObject: FabricObject | null;
    mode: EditorMode;
}

export type ToolType = 'select' | 'image' | 'text' | 'shapes' | 'crop' | 'filters';
