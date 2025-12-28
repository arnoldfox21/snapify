import { useState, useEffect, useCallback } from "react";
// @ts-ignore
import type { Canvas } from "fabric";
import { toast } from "sonner";

interface HistoryState {
    json: string;
    action: string;
}

export const useHistory = (canvas: Canvas | null) => {
    const [history, setHistory] = useState<HistoryState[]>([]);
    const [historyStep, setHistoryStep] = useState<number>(0);
    const [isUndoing, setIsUndoing] = useState(false);

    // Initial save
    useEffect(() => {
        if (canvas && history.length === 0) {
            const json = JSON.stringify(canvas.toJSON());
            setHistory([{ json, action: "Initial State" }]);
        }
    }, [canvas]);

    const saveHistory = useCallback((action: string = "Modified Canvas") => {
        if (!canvas || isUndoing) return;

        const json = JSON.stringify(canvas.toJSON());

        setHistory(prev => {
            const newHistory = prev.slice(0, historyStep + 1);
            if (newHistory.length > 0 && newHistory[newHistory.length - 1].json === json) {
                return newHistory;
            }
            newHistory.push({ json, action });
            setHistoryStep(newHistory.length - 1);
            return newHistory;
        });
    }, [canvas, historyStep, isUndoing]);

    const undo = useCallback(async () => {
        if (historyStep > 0) {
            setIsUndoing(true);
            const prevStep = historyStep - 1;
            const state = history[prevStep];
            const actionUndone = history[historyStep].action;

            try {
                const data = JSON.parse(state.json);
                // @ts-ignore
                const result = canvas?.loadFromJSON(data);

                // Handle Promise (Fabric v6+) or Callback (v5-)
                // @ts-ignore
                if (result && typeof result.then === 'function') {
                    // @ts-ignore
                    await result;
                }

                canvas?.renderAll();
                setHistoryStep(prevStep);
                setIsUndoing(false);
                toast.info(`Undid: ${actionUndone}`);
            } catch (error) {
                console.error("Undo failed", error);
                setIsUndoing(false);
            }
        }
    }, [canvas, history, historyStep]);

    const redo = useCallback(async () => {
        if (historyStep < history.length - 1) {
            setIsUndoing(true);
            const nextStep = historyStep + 1;
            const state = history[nextStep];

            try {
                const data = JSON.parse(state.json);
                // @ts-ignore
                const result = canvas?.loadFromJSON(data);

                // @ts-ignore
                if (result && typeof result.then === 'function') {
                    // @ts-ignore
                    await result;
                }

                canvas?.renderAll();
                setHistoryStep(nextStep);
                setIsUndoing(false);
                toast.info(`Redid: ${state.action}`);
            } catch (error) {
                console.error("Redo failed", error);
                setIsUndoing(false);
            }
        }
    }, [canvas, history, historyStep]);

    useEffect(() => {
        if (!canvas) return;

        const handleAdded = (e: any) => {
            if (isUndoing) return;
            const type = e.target?.type || "Object";
            saveHistory(`Added ${type}`);
        };

        const handleModified = (e: any) => {
            if (isUndoing) return;
            const type = e.target?.type || "Object";
            const actionRaw = e.action || 'Modified';

            let actionName = `Modified ${type}`;

            if (actionRaw === 'drag') actionName = `Moved ${type}`;
            else if (actionRaw === 'scale' || actionRaw === 'scaleX' || actionRaw === 'scaleY') actionName = `Resized ${type}`;
            else if (actionRaw === 'rotate') actionName = `Rotated ${type}`;

            saveHistory(actionName);
        };

        const handleRemoved = (e: any) => {
            if (isUndoing) return;
            const type = e.target?.type || "Object";
            saveHistory(`Removed ${type}`);
        };

        canvas.on("object:added", handleAdded);
        canvas.on("object:modified", handleModified);
        canvas.on("object:removed", handleRemoved);

        return () => {
            canvas.off("object:added", handleAdded);
            canvas.off("object:modified", handleModified);
            canvas.off("object:removed", handleRemoved);
        };
    }, [canvas, saveHistory, isUndoing]);

    return {
        undo,
        redo,
        canUndo: historyStep > 0,
        canRedo: historyStep < history.length - 1,
        saveHistory
    };
};
