import React, { ReactNode } from "react";

interface EditorLayoutProps {
    header: ReactNode;
    toolbar: ReactNode;
    canvas: ReactNode;
    propertiesStats: ReactNode;
    mobileSheet?: ReactNode;
    bottomBar?: ReactNode;
}

export const EditorLayout = ({ header, toolbar, canvas, propertiesStats, bottomBar }: EditorLayoutProps) => {
    return (
        <div className="flex flex-col h-full w-full bg-background overflow-hidden relative">
            {/* Header - Fixed Top */}
            <div className="h-14 border-b border-border bg-card flex-shrink-0 z-20">
                {header}
            </div>

            <div className="flex flex-1 overflow-hidden relative">
                {/* Desktop Toolbar - Fixed Left */}
                <div className="hidden md:flex w-16 flex-col border-r border-border bg-card z-10">
                    {toolbar}
                </div>

                {/* Canvas Area - Flexible */}
                <div className="flex-1 bg-muted/20 relative overflow-hidden flex items-start md:items-center justify-center">
                    {canvas}
                </div>

                {/* Desktop Properties - Fixed Right */}
                <div className="hidden md:flex w-80 h-full flex-col border-l border-border bg-card z-10">
                    {propertiesStats}
                </div>
            </div>

            {/* Mobile Bottom Bar - Static Flex Item (Pushes Canvas Up) */}
            {bottomBar && (
                <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 w-full h-auto shrink-0 touch-none">
                    {bottomBar}
                </div>
            )}
        </div>
    );
};
