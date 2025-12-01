import { toast } from "sonner";
import { saveAs } from "file-saver";

interface SaveOptions {
  filename: string;
  contentType?: string;
  onSuccess?: (filename: string) => void;
  onError?: (error: string) => void;
}

export function useFileSaver() {
  const saveFile = (data: string | Blob | ArrayBuffer, options: SaveOptions) => {
    try {
      // Handle different data types
      let blob: Blob;

      if (data instanceof Blob) {
        blob = data;
      } else if (data instanceof ArrayBuffer) {
        blob = new Blob([data], { type: options.contentType || 'application/octet-stream' });
      } else {
        // Handle string data (base64 or regular strings)
        if (typeof data === 'string' && data.startsWith('data:')) {
          // Convert base64 to binary
          const byteString = atob(data.split(',')[1]);
          const mimeString = data.split(',')[0].split(':')[1].split(';')[0];
          const ab = new ArrayBuffer(byteString.length);
          const ia = new Uint8Array(ab);
          for (let i = 0; i < byteString.length; i++) {
            ia[i] = byteString.charCodeAt(i);
          }
          blob = new Blob([ab], { type: mimeString });
        } else {
          blob = new Blob([data], { type: options.contentType || 'application/octet-stream' });
        }
      }

      // Use file-saver to download the blob
      saveAs(blob, options.filename);

      if (options.onSuccess) {
        options.onSuccess(options.filename);
      }

      toast.success(`File "${options.filename}" downloaded successfully!`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to save file';

      if (options.onError) {
        options.onError(errorMessage);
      }

      toast.error(errorMessage);
    }
  };

  const saveAsText = (text: string, filename: string) => {
    saveFile(text, {
      filename,
      contentType: 'text/plain;charset=utf-8'
    });
  };

  const saveAsJson = (data: unknown, filename: string) => {
    const jsonString = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
    saveFile(jsonString, {
      filename,
      contentType: 'application/json;charset=utf-8'
    });
  };

  const saveAsCsv = (csvData: string, filename: string) => {
    saveFile(csvData, {
      filename,
      contentType: 'text/csv;charset=utf-8'
    });
  };

  return {
    saveFile,
    saveAsText,
    saveAsJson,
    saveAsCsv
  };
}