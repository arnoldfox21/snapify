import Image from "next/image";
import { CheckCircle, Download, FileVideo, FileImage, FileAudio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileDownloadButton } from "@/components/ui/file-download-button";


interface ResultCardProps {
  result: {
    url?: string;
    thumbnail?: string;
    filename?: string;
    title?: string;
    mediaType?: 'video' | 'image' | 'audio' | string;
    quality?: string;
    size?: string;
    duration?: string;
    message?: string;
    audioUrl?: string; // For TikTok audio
  };
  onDownload?: () => void;
}

export function ResultCard({ result, onDownload }: ResultCardProps) {
  if (!result) return null;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* Success Message Banner */}
      <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl flex items-center gap-3 shadow-sm">
        <div className="bg-green-100 p-2 rounded-full">
          <CheckCircle className="h-5 w-5 text-green-600" />
        </div>
        <div>
          <h3 className="font-semibold">Success!</h3>
          <p className="text-sm text-green-700">{result.message || "Your content is ready to download"}</p>
        </div>
      </div>

      <Card className="overflow-hidden border-2 border-primary/10 shadow-lg">
        <CardContent className="p-0">
          <div className="grid md:grid-cols-5 gap-0">
            {/* Preview Section */}
            <div className="md:col-span-2 bg-muted/30 p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-border">
              {result.mediaType === 'video' && result.url ? (
                <div className="w-full rounded-lg overflow-hidden shadow-md bg-black">
                  <video
                    controls
                    className="w-full aspect-video object-contain"
                    src={result.url}
                    poster={result.thumbnail}
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              ) : result.thumbnail ? (
                <div className="relative w-full aspect-square max-w-[250px] rounded-lg overflow-hidden shadow-md">
                  <Image
                    src={result.thumbnail}
                    alt="Content Thumbnail"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              ) : (
                <div className="w-full aspect-video bg-muted flex items-center justify-center rounded-lg">
                  <FileAudio className="h-16 w-16 text-muted-foreground" />
                </div>
              )}
            </div>

            {/* Details Section */}
            <div className="md:col-span-3 p-6 flex flex-col justify-center">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                  {result.mediaType === 'video' ? <FileVideo className="h-6 w-6 text-primary" /> :
                    result.mediaType === 'audio' ? <FileAudio className="h-6 w-6 text-primary" /> :
                      <FileImage className="h-6 w-6 text-primary" />}
                  {result.title || "Ready to Download"}
                </h3>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {result.quality && (
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Quality</span>
                      <span className="font-medium">{result.quality}</span>
                    </div>
                  )}
                  {result.size && (
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Size</span>
                      <span className="font-medium">{result.size}</span>
                    </div>
                  )}
                  {result.duration && (
                    <div className="bg-muted/50 p-3 rounded-lg">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Duration</span>
                      <span className="font-medium">{result.duration}</span>
                    </div>
                  )}
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider block mb-1">Format</span>
                    <span className="font-medium uppercase">{result.filename?.split('.').pop() || 'Unknown'}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <FileDownloadButton
                  url={result.url || ""}
                  filename={result.filename || "download"}
                  label="Download Now"
                  className="w-full"
                  size="lg"
                />

                {result.audioUrl && (
                  <FileDownloadButton
                    url={result.audioUrl}
                    filename={result.filename?.replace('.mp4', '.mp3') || "audio.mp3"}
                    label="Download Audio Only (MP3)"
                    variant="outline"
                    className="w-full"
                  />
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
