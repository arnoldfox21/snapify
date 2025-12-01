import { toast } from "sonner";
import { saveAs } from "file-saver";

interface FileData {
  data: string | Blob | ArrayBuffer;
  filename: string;
  contentType?: string;
  onSuccess?: (filename: string) => void;
  onError?: (error: string) => void;
}

export function useFileDownload() {
  const downloadFile = (fileData: FileData) => {
    try {
      // Handle different data types
      let blob: Blob;

      if (fileData.data instanceof Blob) {
        blob = fileData.data;
      } else if (fileData.data instanceof ArrayBuffer) {
        blob = new Blob([fileData.data], { type: fileData.contentType || 'application/octet-stream' });
      } else {
        // Handle string data (base64 or regular strings)
        blob = new Blob([fileData.data], { type: fileData.contentType || 'application/octet-stream' });
      }

      // Use file-saver to download the blob
      saveAs(blob, fileData.filename);

      if (fileData.onSuccess) {
        fileData.onSuccess(fileData.filename);
      }

      toast.success(`File "${fileData.filename}" downloaded successfully!`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to download file';

      if (fileData.onError) {
        fileData.onError(errorMessage);
      }

      toast.error(errorMessage);
    }
  };

  const downloadAsText = (text: string, filename: string) => {
    downloadFile({
      data: text,
      filename,
      contentType: 'text/plain;charset=utf-8'
    });
  };

  const downloadAsJson = (data: any, filename: string) => {
    const jsonString = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
    downloadFile({
      data: jsonString,
      filename,
      contentType: 'application/json;charset=utf-8'
    });
  };

  const downloadAsCsv = (csvData: string, filename: string) => {
    downloadFile({
      data: csvData,
      filename,
      contentType: 'text/csv;charset=utf-8'
    });
  };

  return {
    downloadFile,
    downloadAsText,
    downloadAsJson,
    downloadAsCsv
  };
}