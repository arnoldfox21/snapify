"use client";

import { useEffect, useCallback, useRef, useReducer, useMemo } from 'react';
import { Loader2, CheckCircle, XCircle, AlertCircle, Download, Pause, Play, Trash2, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { saveAs } from 'file-saver';
import JSZip from 'jszip';

export interface DownloadItem {
  id: string;
  platform: string;
  title: string;
  url: string;
  status: 'pending' | 'connecting' | 'downloading' | 'processing' | 'completed' | 'error' | 'paused';
  progress: number; // 0-100
  bytesDownloaded: number;
  totalBytes: number;
  speed: number; // bytes per second
  eta: number; // estimated time remaining in seconds
  startTime: number;
  retries: number;
  error?: string;
  result?: {
    mediaUrl: string;
    thumbnail?: string;
    format: string;
    quality: string;
    filename: string;
  };
  options?: {
    format?: string;
    quality?: string;
    removeWatermark?: boolean;
  };
}

export type DownloadProgress = DownloadItem;
export type DownloadQueueItem = DownloadItem;

interface DownloadState {
  items: Map<string, DownloadItem>;
  queue: string[];
  activeDownloads: Set<string>;
}

type DownloadAction =
  | { type: 'ADD_TO_QUEUE'; payload: DownloadItem }
  | { type: 'REMOVE_FROM_QUEUE'; payload: string }
  | { type: 'START_DOWNLOAD'; payload: string }
  | { type: 'PAUSE_DOWNLOAD'; payload: string }
  | { type: 'CANCEL_DOWNLOAD'; payload: string }
  | { type: 'UPDATE_PROGRESS'; payload: { id: string; updates: Partial<DownloadItem> } }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'RESET' };

export interface DownloadManagerProps {
  maxConcurrentDownloads?: number;
  className?: string;
}

// Helper functions
const getPlatformColor = (platform: string) => {
  const colors: Record<string, string> = {
    instagram: 'bg-gradient-to-r from-purple-500 to-pink-500',
    tiktok: 'bg-gradient-to-r from-black to-gray-800',
    youtube: 'bg-gradient-to-r from-red-500 to-red-700',
    facebook: 'bg-gradient-to-r from-blue-500 to-blue-700',
    twitter: 'bg-gradient-to-r from-sky-500 to-blue-600',
    pinterest: 'bg-gradient-to-r from-red-600 to-red-800',
  };
  return colors[platform] || 'bg-gradient-to-r from-gray-500 to-gray-700';
};

const getStatusIcon = (status: DownloadItem['status']) => {
  switch (status) {
    case 'connecting':
    case 'downloading':
    case 'processing':
      return <Loader2 className="h-4 w-4 animate-spin" />;
    case 'completed':
      return <CheckCircle className="h-4 w-4" />;
    case 'error':
      return <XCircle className="h-4 w-4" />;
    case 'paused':
      return <Pause className="h-4 w-4" />;
    default:
      return <AlertCircle className="h-4 w-4" />;
  }
};

const getStatusColor = (status: DownloadItem['status']) => {
  switch (status) {
    case 'connecting':
      return 'text-blue-600 bg-blue-50';
    case 'downloading':
      return 'text-green-600 bg-green-50';
    case 'processing':
      return 'text-purple-600 bg-purple-50';
    case 'completed':
      return 'text-emerald-600 bg-emerald-50';
    case 'error':
      return 'text-red-600 bg-red-50';
    case 'paused':
      return 'text-yellow-600 bg-yellow-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
};

function downloadReducer(state: DownloadState, action: DownloadAction): DownloadState {
  switch (action.type) {
    case 'ADD_TO_QUEUE':
      return {
        ...state,
        items: new Map(state.items).set(action.payload.id, action.payload),
        queue: [...state.queue, action.payload.id]
      };
    case 'REMOVE_FROM_QUEUE':
      return {
        ...state,
        items: new Map(Array.from(state.items.entries()).filter(([id]) => id !== action.payload)),
        queue: state.queue.filter(id => id !== action.payload)
      };
    case 'START_DOWNLOAD': {
      const item = state.items.get(action.payload);
      if (!item) return state;
      return {
        ...state,
        activeDownloads: new Set(state.activeDownloads).add(action.payload),
        items: new Map(state.items).set(action.payload, {
          ...item,
          status: 'connecting',
          startTime: Date.now()
        })
      };
    }
    case 'PAUSE_DOWNLOAD': {
      const item = state.items.get(action.payload);
      if (!item) return state;
      return {
        ...state,
        activeDownloads: new Set(Array.from(state.activeDownloads).filter(id => id !== action.payload)),
        items: new Map(state.items).set(action.payload, {
          ...item,
          status: 'paused'
        })
      };
    }
    case 'CANCEL_DOWNLOAD':
      return {
        ...state,
        activeDownloads: new Set(Array.from(state.activeDownloads).filter(id => id !== action.payload)),
        items: new Map(Array.from(state.items.entries()).filter(([id]) => id !== action.payload)),
        queue: state.queue.filter(id => id !== action.payload)
      };
    case 'UPDATE_PROGRESS': {
      const item = state.items.get(action.payload.id);
      if (!item) return state;
      return {
        ...state,
        items: new Map(state.items).set(action.payload.id, {
          ...item,
          ...action.payload.updates
        })
      };
    }
    case 'CLEAR_COMPLETED':
      return {
        ...state,
        items: new Map(Array.from(state.items.entries()).filter(([, item]) => item.status !== 'completed')),
        queue: state.queue.filter(id => {
          const item = state.items.get(id);
          return item && item.status !== 'completed';
        })
      };
    case 'RESET':
      return {
        items: new Map(),
        queue: [],
        activeDownloads: new Set()
      };
    default:
      return state;
  }
}

function DownloadManager({
  maxConcurrentDownloads = 3,
  className
}: DownloadManagerProps) {
  const [state, dispatch] = useReducer(downloadReducer, {
    items: new Map<string, DownloadItem>(),
    queue: [],
    activeDownloads: new Set<string>()
  });

  const abortControllersRef = useRef<Map<string, AbortController>>(new Map());
  const intervalsRef = useRef<Map<string, ReturnType<typeof setInterval>>>(new Map());

  // Client-side detection using useEffect
  const isClient = useRef(false);
  useEffect(() => {
    isClient.current = true;
  }, []);

  // Format bytes to human readable format
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Format duration to human readable format
  const formatDuration = (seconds: number): string => {
    if (seconds < 60) return `${Math.round(seconds)}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${Math.round(seconds % 60)}s`;
    return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
  };

  // Sleep helper
  const sleep = useCallback((ms: number, signal?: AbortSignal) => {
    return new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(resolve, ms);
      if (signal) {
        signal.addEventListener('abort', () => {
          clearTimeout(timeout);
          reject(new DOMException('Aborted', 'AbortError'));
        });
      }
    });
  }, []);

  // Update download progress
  const updateDownloadProgress = useCallback((id: string, updates: Partial<DownloadItem>) => {
    dispatch({ type: 'UPDATE_PROGRESS', payload: { id, updates } });
  }, [dispatch]);

  // Simulate platform-specific download process
  const simulatePlatformDownload = useCallback(async (
    download: DownloadItem,
    signal: AbortSignal,
    options?: DownloadItem['options']
  ) => {
    const { id, platform } = download;

    // Simulate different platform processing times
    const processingTimes: Record<string, number> = {
      instagram: 2000,
      tiktok: 3000,
      youtube: 1500,
      facebook: 2500,
      twitter: 1800,
      pinterest: 1200,
    };

    const processingTime = processingTimes[platform] || 2000;
    const totalSize = Math.random() * 50 * 1024 * 1024 + 5 * 1024 * 1024; // 5-55 MB

    // Phase 1: Connecting and extracting content
    updateDownloadProgress(id, { status: 'connecting' });
    await sleep(processingTime / 4, signal);

    // Phase 2: Downloading content
    updateDownloadProgress(id, { status: 'downloading', totalBytes: totalSize });

    // Simulate download progress
    const startTime = Date.now();
    let bytesDownloaded = 0;

    const progressInterval = setInterval(() => {
      if (signal.aborted) {
        clearInterval(progressInterval);
        return;
      }

      const elapsed = Date.now() - startTime;
      const progress = Math.min((elapsed / processingTime) * 100, 95);
      bytesDownloaded = (totalSize * progress) / 100;
      const speed = bytesDownloaded / (elapsed / 1000);
      const remainingBytes = totalSize - bytesDownloaded;
      const eta = speed > 0 ? remainingBytes / speed : 0;

      updateDownloadProgress(id, {
        progress,
        bytesDownloaded,
        speed,
        eta
      });

      if (progress >= 95) {
        clearInterval(progressInterval);
      }
    }, 100);

    intervalsRef.current.set(id, progressInterval);
    await sleep(processingTime * 0.7, signal);

    // Phase 3: Processing (e.g., watermark removal)
    updateDownloadProgress(id, { status: 'processing', progress: 95 });
    await sleep(processingTime / 4, signal);

    if (signal.aborted) {
      return;
    }

    // Complete download
    const format = options?.format || 'mp4';
    const quality = options?.quality || 'HD';
    updateDownloadProgress(id, {
      status: 'completed',
      progress: 100,
      bytesDownloaded: totalSize,
      result: {
        mediaUrl: `data:video/${format};base64,simulated-data`,
        thumbnail: `data:image/jpeg;base64,simulated-thumbnail`,
        format,
        quality,
        filename: `${platform}-${download.title}-${Date.now()}.${format}`
      }
    });

    clearInterval(progressInterval);
  }, [updateDownloadProgress, sleep]);

  // Start download process
  const startDownload = useCallback(async (id: string) => {
    // Only start downloads when component is mounted on client
    if (!isClient.current) return;

    const item = state.items.get(id);
    if (!item) return;

    const abortController = new AbortController();
    abortControllersRef.current.set(id, abortController);

    try {
      // Simulate platform-specific content extraction
      await simulatePlatformDownload(item, abortController.signal, item.options);
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        updateDownloadProgress(id, { status: 'error', error: error.message });
      }
    }
  }, [simulatePlatformDownload, updateDownloadProgress, state.items]);

  // Pause download
  const pauseDownload = useCallback((id: string) => {
    const abortController = abortControllersRef.current.get(id);
    if (abortController) {
      abortController.abort();
      updateDownloadProgress(id, { status: 'paused' });
    }

    const interval = intervalsRef.current.get(id);
    if (interval) {
      clearInterval(interval);
    }
  }, [updateDownloadProgress]);

  // Resume download
  const resumeDownload = useCallback((id: string) => {
    startDownload(id);
  }, [startDownload]);

  // Cancel download
  const cancelDownload = useCallback((id: string) => {
    pauseDownload(id);
    dispatch({ type: 'CANCEL_DOWNLOAD', payload: id });
  }, [pauseDownload, dispatch]);

  // Download file
  const downloadFile = useCallback((download: DownloadItem) => {
    if (download.result) {
      // In a real implementation, this would download the actual file
      // For now, we'll simulate it
      const blob = new Blob(['simulated content'], { type: `application/${download.result.format}` });
      saveAs(blob, download.result.filename);
    }
  }, []);

  // Clear completed downloads
  const clearCompleted = useCallback(() => {
    dispatch({ type: 'CLEAR_COMPLETED' });
  }, [dispatch]);

  // Download all as ZIP
  const downloadAllAsZIP = useCallback(async () => {
    const completedItems = Array.from(state.items.values()).filter(item => item.status === 'completed' && item.result);

    if (completedItems.length === 0) return;

    const zip = new JSZip();

    completedItems.forEach(item => {
      if (item.result) {
        zip.file(item.result.filename, 'simulated content');
      }
    });

    const content = await zip.generateAsync({ type: 'blob' });
    saveAs(content, `snapify-downloads-${Date.now()}.zip`);
  }, [state.items]);

  // Process queue - simplified to avoid re-renders
  useEffect(() => {
    // Only process queue after component is mounted on client
    if (!isClient.current) return;

    const activeCount = state.activeDownloads.size;
    const pendingItems = state.queue
      .filter(id => {
        const item = state.items.get(id);
        return item?.status === 'pending';
      })
      .slice(0, maxConcurrentDownloads - activeCount);

    if (pendingItems.length > 0) {
      pendingItems.forEach(id => {
        dispatch({ type: 'START_DOWNLOAD', payload: id });
        startDownload(id);
      });
    }
  }, [state.queue, state.activeDownloads.size, state.items, maxConcurrentDownloads, startDownload, dispatch]);

  // Calculate total speed - memoized to avoid unnecessary renders
  const totalSpeed = useMemo(() =>
    Array.from(state.items.values())
      .filter(item => item.status === 'downloading')
      .reduce((sum, item) => sum + item.speed, 0),
    [state.items]
  );

  // Get active downloads count
  const activeDownloads = useMemo(() =>
    Array.from(state.items.values())
      .filter(item =>
        item.status === 'connecting' ||
        item.status === 'downloading' ||
        item.status === 'processing'
      ).length,
    [state.items]
  );

  return (
    <Card className={cn("w-full max-w-4xl", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Download Manager</CardTitle>
          <div className="flex items-center space-x-2">
            <div className="text-sm text-gray-500">
              {activeDownloads} active • {state.items.size} total
            </div>
            {totalSpeed > 0 && (
              <div className="text-sm font-medium text-green-600">
                {formatBytes(totalSpeed)}/s
              </div>
            )}
            {Array.from(state.items.values()).filter(item => item.status === 'completed').length > 0 && (
              <Button
                size="sm"
                variant="outline"
                onClick={downloadAllAsZIP}
                className="text-xs"
              >
                <Download className="h-3 w-3 mr-1" />
                ZIP All
              </Button>
            )}
            {Array.from(state.items.values()).filter(item => item.status === 'completed').length > 0 && (
              <Button
                size="sm"
                variant="ghost"
                onClick={clearCompleted}
                className="text-xs"
              >
                Clear Completed
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Queue Items */}
        {state.items.size === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-sm">No downloads in progress</p>
            <p className="text-xs mt-1">Add media URLs to start downloading</p>
          </div>
        ) : (
          <>
            {/* Active Downloads */}
            {Array.from(state.items.values()).map((download) => (
              <div
                key={download.id}
                className="border rounded-lg p-4 space-y-3 transition-all hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          getPlatformColor(download.platform)
                        )} />
                        <h4 className="font-medium text-gray-900 truncate">
                          {download.title}
                        </h4>
                        <span className="text-xs text-gray-500 capitalize">
                          {download.platform}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={cn(
                          "flex items-center space-x-1 px-2 py-1 rounded-full text-xs",
                          getStatusColor(download.status)
                        )}>
                          {getStatusIcon(download.status)}
                          <span className="capitalize">{download.status}</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    {download.status !== 'error' && (
                      <div className="mb-3">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className={cn(
                              "h-2 rounded-full transition-all duration-300",
                              download.status === 'completed' ? 'bg-green-500' :
                                download.status === 'paused' ? 'bg-yellow-500' :
                                  'bg-blue-500'
                            )}
                            style={{ width: `${download.progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Details */}
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span>
                          {formatBytes(download.bytesDownloaded)}
                          {download.totalBytes > 0 && ` / ${formatBytes(download.totalBytes)}`}
                        </span>
                        {download.speed > 0 && (
                          <span>{formatBytes(download.speed)}/s</span>
                        )}
                        {download.eta > 0 && (
                          <span>ETA: {formatDuration(download.eta)}</span>
                        )}
                        {download.retries > 0 && (
                          <span className="text-yellow-600">
                            Retries: {download.retries}
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center space-x-1">
                        {download.status === 'downloading' && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => pauseDownload(download.id)}
                            className="text-xs"
                          >
                            <Pause className="h-3 w-3" />
                          </Button>
                        )}
                        {download.status === 'paused' && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => resumeDownload(download.id)}
                            className="text-xs"
                          >
                            <Play className="h-3 w-3" />
                          </Button>
                        )}
                        {download.status === 'completed' && download.result && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => downloadFile(download)}
                            className="text-xs"
                          >
                            <Download className="h-3 w-3 mr-1" />
                            Download
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => cancelDownload(download.id)}
                          className="text-xs text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>

                    {/* Error */}
                    {download.status === 'error' && download.error && (
                      <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                        {download.error}
                      </div>
                    )}

                    {/* Result Info */}
                    {download.status === 'completed' && download.result && (
                      <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-xs text-green-700">
                        <div className="flex items-center space-x-4">
                          <span>Format: {download.result.format}</span>
                          <span>Quality: {download.result.quality}</span>
                          <span className="truncate max-w-32">{download.result.filename}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Pending Queue Items */}
            {state.queue.filter(id => {
              const item = state.items.get(id);
              return item?.status === 'pending';
            }).map((id) => {
              const item = state.items.get(id)!;
              return (
                <div
                  key={id}
                  className="border border-dashed rounded-lg p-4 space-y-2 opacity-75"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        getPlatformColor(item.platform)
                      )} />
                      <span className="text-sm font-medium text-gray-700 truncate">
                        {item.platform} Content
                      </span>
                      <span className="text-xs text-gray-500 truncate max-w-48">
                        {item.url}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500 capitalize">
                        Pending
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => cancelDownload(id)}
                        className="text-xs text-red-600"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </>
        )}
      </CardContent>
    </Card>
  );
}

DownloadManager.displayName = 'DownloadManager';

export default DownloadManager;