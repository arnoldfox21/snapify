import { CheckCircle, Shield, Loader2, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface ProgressCardProps {
  status: 'idle' | 'connecting' | 'downloading' | 'processing' | 'completed' | 'error';
  progress: number;
  error?: string;
  details?: {
    bytesDownloaded: number;
    totalBytes: number;
    speed: number;
    eta: number;
  };
}

export function ProgressCard({ status, progress, error, details }: ProgressCardProps) {
  if (status === 'idle') return null;

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDuration = (seconds: number): string => {
    if (seconds < 60) return `${Math.round(seconds)}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${Math.round(seconds % 60)}s`;
    return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
  };

  const getStatusColor = () => {
    switch (status) {
      case 'error': return 'bg-red-50 border-red-200 text-red-700';
      case 'completed': return 'bg-green-50 border-green-200 text-green-700';
      default: return 'bg-blue-50 border-blue-200 text-blue-700';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'error': return <AlertCircle className="h-6 w-6 text-red-600" />;
      case 'completed': return <CheckCircle className="h-6 w-6 text-green-600" />;
      default: return <Loader2 className="h-6 w-6 text-blue-600 animate-spin" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'connecting': return 'Connecting to server...';
      case 'downloading': return 'Downloading content...';
      case 'processing': return 'Processing media...';
      case 'completed': return 'Process completed!';
      case 'error': return 'Process failed';
      default: return 'Loading...';
    }
  };

  return (
    <div className="max-w-4xl mx-auto mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className={`p-6 rounded-xl border shadow-sm ${getStatusColor()}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            {getStatusIcon()}
            <div>
              <h3 className="font-semibold text-lg">{getStatusText()}</h3>
              {status !== 'error' && status !== 'completed' && (
                <p className="text-sm opacity-80">Please wait while we process your request</p>
              )}
            </div>
          </div>
          <span className="text-2xl font-bold">
            {Math.round(progress)}%
          </span>
        </div>

        {status !== 'error' && (
          <div className="w-full bg-black/10 rounded-full h-3 mb-4 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ease-out ${
                status === 'completed' ? 'bg-green-500' : 'bg-blue-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {status !== 'error' && details && details.totalBytes > 0 && (
          <div className="grid grid-cols-3 gap-4 text-sm opacity-80 border-t border-black/10 pt-4 mt-2">
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-wider opacity-70">Size</span>
              <span className="font-mono">{formatBytes(details.bytesDownloaded)} / {formatBytes(details.totalBytes)}</span>
            </div>
            {details.speed > 0 && (
              <div className="flex flex-col text-center">
                <span className="text-xs uppercase tracking-wider opacity-70">Speed</span>
                <span className="font-mono">{formatBytes(details.speed)}/s</span>
              </div>
            )}
            {details.eta > 0 && (
              <div className="flex flex-col text-right">
                <span className="text-xs uppercase tracking-wider opacity-70">Time Left</span>
                <span className="font-mono">{formatDuration(details.eta)}</span>
              </div>
            )}
          </div>
        )}

        {status === 'error' && error && (
          <div className="bg-red-100/50 p-4 rounded-lg border border-red-200 mt-2">
            <p className="text-red-800 font-medium">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
