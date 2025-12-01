"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Loader2, CheckCircle, XCircle, AlertCircle, Download } from 'lucide-react';
import { Button } from './button';
import { Card, CardContent } from './card';
import { cn } from '@/lib/utils';
import { API_URLS, API_ENDPOINTS } from '@/lib/constants';

export interface ProgressStatus {
  operationId: string;
  progress: number;
  totalSteps: number;
  percentage: number;
  status: 'processing' | 'completed' | 'failed' | 'not_found';
  message: string;
  startTime?: number;
  endTime?: number;
  duration?: number;
  error?: string;
  downloadUrl?: string;
  filename?: string;
  size?: number;
}

export interface ProgressBarProps {
  operationId?: string;
  status?: ProgressStatus;
  onComplete?: (status: ProgressStatus) => void;
  onError?: (status: ProgressStatus) => void;
  onProgress?: (status: ProgressStatus) => void;
  showPercentage?: boolean;
  showTime?: boolean;
  showFileSize?: boolean;
  showDownload?: boolean;
  compact?: boolean;
  className?: string;
  autoRemove?: boolean;
  autoRemoveDelay?: number; // milliseconds
}

const API_BASE_URL = API_URLS.default;

export default function ProgressBar({
  operationId,
  status: initialStatus,
  onComplete,
  onError,
  onProgress,
  showPercentage = true,
  showTime = true,
  showFileSize = false,
  showDownload = true,
  compact = false,
  className,
  autoRemove = false,
  autoRemoveDelay = 5000
}: ProgressBarProps) {
  const [status, setStatus] = useState<ProgressStatus | null>(initialStatus || null);
  const [isPolling, setIsPolling] = useState(false);
  const [shouldRemove, setShouldRemove] = useState(false);

  // Fetch progress from API
  const fetchProgress = useCallback(async (id: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.pdf.status}/${id}`);
      const data: ProgressStatus = await response.json();

      if (!response.ok) {
        if (data.status === 'not_found') {
          setStatus(null);
          setShouldRemove(true);
          return;
        }
        throw new Error(data.error || 'Failed to fetch progress');
      }

      setStatus(data);

      // Call callbacks
      if (data.status === 'completed') {
        onComplete?.(data);
        setIsPolling(false);

        if (autoRemove) {
          setTimeout(() => setShouldRemove(true), autoRemoveDelay);
        }
      } else if (data.status === 'failed') {
        onError?.(data);
        setIsPolling(false);

        if (autoRemove) {
          setTimeout(() => setShouldRemove(true), autoRemoveDelay);
        }
      } else {
        onProgress?.(data);
      }

      return data;
    } catch (error) {
      console.error('Error fetching progress:', error);
      setStatus({
        operationId: id,
        progress: 0,
        totalSteps: 100,
        percentage: 0,
        status: 'failed',
        message: 'Failed to fetch progress',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      setIsPolling(false);
      onError?.(status as ProgressStatus);
    }
  }, [onComplete, onError, onProgress, autoRemove, autoRemoveDelay]);

  // Start polling when operationId is provided
  useEffect(() => {
    if (!operationId || isPolling) return;

    // Don't poll for temporary operation IDs
    if (operationId.startsWith('temp-')) {
      setStatus(null);
      setShouldRemove(true);
      return;
    }

    setIsPolling(true);

    const pollProgress = async () => {
      const data = await fetchProgress(operationId!);

      if (data && (data.status === 'processing' || data.status === 'not_found')) {
        // Continue polling if still processing or Not found yet
        const timer = setTimeout(pollProgress, 1000);
        return () => clearTimeout(timer);
      }
    };

    pollProgress();
  }, [operationId, isPolling, fetchProgress]);

  // Update status when initialStatus changes
  useEffect(() => {
    if (initialStatus) {
      setStatus(initialStatus);

      if (initialStatus.status === 'completed') {
        setIsPolling(false);
        if (autoRemove) {
          setTimeout(() => setShouldRemove(true), autoRemoveDelay);
        }
      } else if (initialStatus.status === 'failed') {
        setIsPolling(false);
        if (autoRemove) {
          setTimeout(() => setShouldRemove(true), autoRemoveDelay);
        }
      }
    }
  }, [initialStatus, autoRemove, autoRemoveDelay]);

  // Format duration
  const formatDuration = (ms: number): string => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    if (minutes > 0) {
      return `${minutes}m ${remainingSeconds}s`;
    }
    return `${remainingSeconds}s`;
  };

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Get status color
  const getStatusColor = (status: ProgressStatus['status']) => {
    switch (status) {
      case 'processing':
        return 'text-blue-600 bg-blue-50';
      case 'completed':
        return 'text-green-600 bg-green-50';
      case 'failed':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  // Get progress bar color
  const getProgressColor = (status: ProgressStatus['status']) => {
    switch (status) {
      case 'processing':
        return 'bg-blue-600';
      case 'completed':
        return 'bg-green-600';
      case 'failed':
        return 'bg-red-600';
      default:
        return 'bg-gray-400';
    }
  };

  // Get status icon
  const getStatusIcon = (status: ProgressStatus['status']) => {
    switch (status) {
      case 'processing':
        return <Loader2 className="h-4 w-4 animate-spin" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'failed':
        return <XCircle className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  if (shouldRemove || !status) {
    return null;
  }

  if (compact) {
    return (
      <div className={cn("flex items-center space-x-3", className)}>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-gray-700 truncate">
              {status.message}
            </span>
            {showPercentage && (
              <span className="text-xs text-gray-500">
                {status.percentage}%
              </span>
            )}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={cn("h-2 rounded-full transition-all duration-300", getProgressColor(status.status))}
              style={{ width: `${status.percentage}%` }}
            />
          </div>
        </div>
        <div className={cn("flex items-center space-x-1 px-2 py-1 rounded-full text-xs", getStatusColor(status.status))}>
          {getStatusIcon(status.status)}
          <span className="capitalize">{status.status}</span>
        </div>
      </div>
    );
  }

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          {/* Status Icon */}
          <div className={cn("flex items-center justify-center w-8 h-8 rounded-full", getStatusColor(status.status))}>
            {getStatusIcon(status.status)}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-gray-900 capitalize">
                {status.status === 'processing' ? 'Processing' : status.status}
              </h4>
              {showPercentage && (
                <span className="text-sm font-medium text-gray-600">
                  {status.percentage}%
                </span>
              )}
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
              <div
                className={cn("h-2 rounded-full transition-all duration-300", getProgressColor(status.status))}
                style={{ width: `${status.percentage}%` }}
              />
            </div>

            {/* Message */}
            <p className="text-sm text-gray-600 mb-2">
              {status.message}
            </p>

            {/* Additional Info */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center space-x-4">
                {showTime && status.startTime && (
                  <span>
                    Duration: {formatDuration(status.duration || Date.now() - status.startTime)}
                  </span>
                )}
                {showFileSize && status.size && (
                  <span>
                    Size: {formatFileSize(status.size)}
                  </span>
                )}
                {status.filename && (
                  <span className="truncate max-w-32">
                    {status.filename}
                  </span>
                )}
              </div>

              {/* Download Button */}
              {showDownload && status.status === 'completed' && status.downloadUrl && (
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  className="text-xs"
                >
                  <a href={`${API_BASE_URL}${status.downloadUrl}`} download={status.filename}>
                    <Download className="h-3 w-3 mr-1" />
                    Download
                  </a>
                </Button>
              )}
            </div>

            {/* Error Details */}
            {status.status === 'failed' && status.error && (
              <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                Error: {status.error}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}