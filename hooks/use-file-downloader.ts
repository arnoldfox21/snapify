'use client'
import { useState, useCallback } from 'react';
import FileSaver from 'file-saver';

interface DownloadStats {
  loaded: number;
  total: number;
}

interface UseFileDownloaderReturn {
  isDownloading: boolean;
  progress: number;
  stats: DownloadStats;
  error: string | null;
  downloadFile: (url: string, filename: string) => Promise<void>;
}

export function useFileDownloader(): UseFileDownloaderReturn {
  const [isDownloading, setIsDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stats, setStats] = useState<DownloadStats>({ loaded: 0, total: 0 });
  const [error, setError] = useState<string | null>(null);

  const downloadFile = useCallback(async (url: string, filename: string) => {
    try {
      setIsDownloading(true);
      setProgress(0);
      setStats({ loaded: 0, total: 0 });
      setError(null);

      const response = await fetch(url);
      if (!response.ok) throw new Error('Download failed');

      const contentLength = response.headers.get('content-length');
      const total = contentLength ? parseInt(contentLength, 10) : 0;
      let loaded = 0;

      const reader = response.body?.getReader();
      if (!reader) throw new Error('ReadableStream not supported');

      const chunks = [];
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        chunks.push(value);
        loaded += value.length;

        if (total > 0) {
          setProgress(Math.round((loaded / total) * 100));
          setStats({ loaded, total });
        }
      }

      const blob = new Blob(chunks);
      FileSaver.saveAs(blob, filename);
    } catch (err) {
      console.error("Download failed:", err);
      setError(err instanceof Error ? err.message : 'Download failed');
    } finally {
      setIsDownloading(false);
      setProgress(0);
      setStats({ loaded: 0, total: 0 });
    }
  }, []);

  return {
    isDownloading,
    progress,
    stats,
    error,
    downloadFile
  };
}
