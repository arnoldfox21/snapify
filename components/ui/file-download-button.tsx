"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { useFileDownloader } from '@/hooks/use-file-downloader';
import { cn } from '@/lib/utils';

interface FileDownloadButtonProps {
  url: string;
  filename: string;
  label?: string;
  className?: string;
  disabled?: boolean;
}

export function FileDownloadButton({ 
  url, 
  filename, 
  label = "Download", 
  className,
  disabled = false
}: FileDownloadButtonProps) {
  const { isDownloading, progress, stats, downloadFile } = useFileDownloader();

  const handleDownload = async () => {
    if (url) {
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
    <div className={cn("flex flex-col gap-2", className)}>
      <Button 
        onClick={handleDownload}
        disabled={disabled || isDownloading || !url}
        className="w-full sm:w-auto"
      >
        {isDownloading ? (
          <>
            <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
            Downloading... {progress > 0 && `${progress}%`}
          </>
        ) : (
          <>
            <Download className="mr-2 h-4 w-4" />
            {label}
          </>
        )}
      </Button>
      {isDownloading && (
        <>
          <div className="w-full bg-gray-200 rounded-full h-1.5 dark:bg-gray-700">
            <div 
              className="bg-primary h-1.5 rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            />
          </div>
          {stats.total > 0 && (
            <p className="text-xs text-center text-muted-foreground">
              {formatBytes(stats.loaded)} / {formatBytes(stats.total)}
            </p>
          )}
        </>
      )}
    </div>
  );
}
