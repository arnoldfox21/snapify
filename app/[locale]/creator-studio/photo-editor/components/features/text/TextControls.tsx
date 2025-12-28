import React from "react";
// @ts-ignore
import type { FabricObject } from "fabric";
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight } from "lucide-react";

interface TextControlsProps {
    object: FabricObject;
    onChange: (key: string, value: any) => void;
}

export const TextControls = ({ object, onChange }: TextControlsProps) => {
    // @ts-ignore
    const { fontWeight, fontStyle, underline, textAlign, fontSize, fill, fontFamily } = object;

    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <label className="text-xs text-muted-foreground">Content</label>
                <textarea
                    className="w-full bg-input border border-input rounded p-2 text-sm text-foreground focus:outline-hidden focus:ring-1 focus:ring-ring"
                    // @ts-ignore
                    value={object.text}
                    onChange={(e) => onChange("text", e.target.value)}
                />
            </div>

            <div className="flex gap-2">
                <button
                    onClick={() => onChange("fontWeight", fontWeight === "bold" ? "normal" : "bold")}
                    className={`p-2 rounded ${fontWeight === "bold" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
                >
                    <Bold size={16} />
                </button>
                <button
                    onClick={() => onChange("fontStyle", fontStyle === "italic" ? "normal" : "italic")}
                    className={`p-2 rounded ${fontStyle === "italic" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
                >
                    <Italic size={16} />
                </button>
                <button
                    onClick={() => onChange("underline", !underline)}
                    className={`p-2 rounded ${underline ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
                >
                    <Underline size={16} />
                </button>
            </div>

            <div className="space-y-2">
                <label className="text-xs text-muted-foreground">Size & Color</label>
                <div className="flex gap-2">
                    <input
                        type="number"
                        value={fontSize}
                        onChange={(e) => onChange("fontSize", parseInt(e.target.value))}
                        className="w-16 bg-input border border-input rounded p-1 text-sm text-foreground focus:outline-hidden focus:ring-1 focus:ring-ring"
                    />
                    <input
                        type="color"
                        value={fill as string}
                        onChange={(e) => onChange("fill", e.target.value)}
                        className="w-8 h-8 rounded cursor-pointer bg-transparent"
                    />
                </div>
            </div>
            <div className="flex gap-2">
                <button onClick={() => onChange("textAlign", 'left')} className={`p-2 rounded ${textAlign === 'left' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}><AlignLeft size={16} /></button>
                <button onClick={() => onChange("textAlign", 'center')} className={`p-2 rounded ${textAlign === 'center' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}><AlignCenter size={16} /></button>
                <button onClick={() => onChange("textAlign", 'right')} className={`p-2 rounded ${textAlign === 'right' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}><AlignRight size={16} /></button>
            </div>
        </div>
    );
};
