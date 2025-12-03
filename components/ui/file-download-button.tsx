"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Download, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { useFileDownloader } from '@/hooks/use-file-downloader';
import { cn } from '@/lib/utils';
import { createPortal } from 'react-dom';

interface FileDownloadButtonProps {
  url: string;
  filename: string;
  label?: string;
  className?: string;
  disabled?: boolean;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}

export function FileDownloadButton({ 
  url, 
  filename, 
  label = "Download", 
  className,
  disabled = false,
  variant = "default",
  size = "default"
}: FileDownloadButtonProps) {
  const { isDownloading, progress, stats, downloadFile, error } = useFileDownloader();
  const [showProgress, setShowProgress] = useState(false);
  
  // Derived state for completion
  const downloadComplete = showProgress && !isDownloading && !error;

  useEffect(() => {
    if (downloadComplete) {
      // Hide progress modal after 1 second
      const timer = setTimeout(() => setShowProgress(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [downloadComplete]);

  const handleDownload = async () => {
    if (url) {
      setShowProgress(true);
      await downloadFile(url, filename);
    }
  };

  // Helper function to format bytes
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <>
      <Button 
        onClick={handleDownload}
        disabled={disabled || isDownloading || !url}
        className={cn("relative overflow-hidden", className)}
        variant={variant}
        size={size}
      >
        {isDownloading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Downloading...
          </>
        ) : downloadComplete ? (
          <>
            <CheckCircle className="mr-2 h-4 w-4" />
            Downloaded
          </>
        ) : (
          <>
            <Download className="mr-2 h-4 w-4" />
            {label}
          </>
        )}
      </Button>

      {/* Portal for Fixed Progress Bar/Modal */}
      {showProgress && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-background border rounded-xl shadow-2xl w-full max-w-md p-6 animate-in slide-in-from-bottom-10 duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                {downloadComplete ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : error ? (
                  <XCircle className="h-5 w-5 text-red-500" />
                ) : (
                  <Download className="h-5 w-5 text-primary" />
                )}
                {downloadComplete ? "Download Complete" : error ? "Download Failed" : "Downloading File..."}
              </h3>
              <span className="text-sm font-medium text-muted-foreground">
                {Math.round(progress)}%
              </span>
            </div>

            <div className="w-full bg-secondary rounded-full h-3 mb-2 overflow-hidden">
              <div 
                className={cn(
                  "h-full transition-all duration-300 ease-out",
                  downloadComplete ? "bg-green-500" : error ? "bg-red-500" : "bg-primary"
                )}
                style={{ width: `${downloadComplete ? 100 : progress}%` }}
              />
            </div>

            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{filename}</span>
              {stats.total > 0 && (
                <span>
                  {formatBytes(stats.loaded)} / {formatBytes(stats.total)}
                </span>
              )}
            </div>
            
            {error && (
              <p className="text-red-500 text-sm mt-2">{error || "An error occurred"}</p>
            )}

            {downloadComplete && (
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full mt-4"
                onClick={() => setShowProgress(false)}
              >
                Close
              </Button>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
