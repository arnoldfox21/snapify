// @ts-ignore
import type { FabricObject } from "fabric";

export const styleObject = (obj: any) => {
    obj.set({
        transparentCorners: false,
        cornerColor: '#ffffff',
        cornerStrokeColor: '#2563eb',
        borderColor: '#2563eb',
        cornerSize: 12,
        padding: 10,
        cornerStyle: 'circle',
        borderDashArray: [4, 4]
    });
};
