// API configuration and utilities

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// API response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  operationId?: string;
}

export interface FileUploadResponse {
  success: boolean;
  operationId: string;
  downloadUrl?: string;
  filename?: string;
  originalName: string;
  size?: number;
  originalSize?: number;
  compressedSize?: number;
  compressionRatio?: number;
  filesMerged?: number;
  dimensions?: {
    original?: { width: number; height: number };
    converted?: { width: number; height: number };
  };
  format?: string;
  results?: Array<{
    originalName: string;
    downloadUrl: string;
    filename: string;
    originalSize: number;
    processedSize: number;
    compressionRatio: number;
  }>;
  summary?: {
    totalSizeFormatted: string;
    fileTypes: Record<string, number>;
  };
  totalFiles?: number;
}

// Error handling
export class ApiError extends Error {
  status: number;
  operationId?: string;

  constructor(message: string, status: number = 500, operationId?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.operationId = operationId;
  }
}

// Generic API client
export class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  public async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;

    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new ApiError(
          data.error || data.message || 'Request failed',
          response.status,
          data.operationId
        );
      }

      return data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        error instanceof Error ? error.message : 'Unknown error'
      );
    }
  }

  // File upload helper
  async uploadFile(
    endpoint: string,
    file: File,
    additionalData?: Record<string, unknown>
  ): Promise<ApiResponse<FileUploadResponse>> {
    const formData = new FormData();
    formData.append('file', file);

    // Add additional form data
    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value.toString());
        }
      });
    }

    return this.request(endpoint, {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  }

  // Multiple files upload helper
  async uploadFiles(
    endpoint: string,
    files: File[],
    additionalData?: Record<string, unknown>
  ): Promise<ApiResponse<FileUploadResponse>> {
    const formData = new FormData();

    files.forEach((file) => {
      formData.append(`files`, file);
    });

    // Add additional form data
    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value.toString());
        }
      });
    }

    return this.request(endpoint, {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  }

  // Download file helper
  async downloadFile(url: string, filename?: string): Promise<void> {
    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Download failed: ${response.statusText}`);
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      throw new ApiError(
        error instanceof Error ? error.message : 'Download failed'
      );
    }
  }
}

// Create default API client
const apiClient = new ApiClient();

// PDF operations
export const pdfApi = {
  convertToWord: async (file: File): Promise<{
    success: boolean;
    filename: string;
    size: number;
    type: string;
  }> => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_BASE_URL}/api/pdf/to-word`, {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header for FormData - browser does it automatically
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Conversion failed');
      }

      // Get filename from Content-Disposition header or create default
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = `${file.name.replace(/\.pdf$/i, '')}_converted.docx`;

      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="([^"]+)"/);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1];
        }
      }

      // Convert response to blob and download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);

      return {
        success: true,
        filename,
        size: blob.size,
        type: blob.type
      };
    } catch (error) {
      throw error;
    }
  },

  compress: async (file: File, quality?: 'low' | 'medium' | 'high'): Promise<{
    success: boolean;
    filename: string;
    originalSize: number;
    compressedSize: number;
    compressionRatio: number;
    size: number;
    type: string;
  }> => {
    const formData = new FormData();
    formData.append('file', file);
    if (quality) {
      formData.append('quality', quality);
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/pdf/compress`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Compression failed');
      }

      // Get filename and metadata from headers
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = `${file.name.replace(/\.pdf$/i, '')}_compressed.pdf`;

      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="([^"]+)"/);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1];
        }
      }

      const originalSize = parseInt(response.headers.get('X-Original-Size') || '0', 10);
      const compressedSize = parseInt(response.headers.get('X-Compressed-Size') || '0', 10);
      const compressionRatio = parseInt(response.headers.get('X-Compression-Ratio') || '0', 10);

      // Convert response to blob and download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);

      return {
        success: true,
        filename,
        originalSize,
        compressedSize,
        compressionRatio,
        size: blob.size,
        type: blob.type
      };
    } catch (error) {
      throw error;
    }
  },

  merge: async (files: File[]): Promise<{
    success: boolean;
    filename: string;
    filesMerged: number;
    size: number;
    type: string;
  }> => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });

    try {
      const response = await fetch(`${API_BASE_URL}/api/pdf/merge`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Merge failed');
      }

      // Get filename from response
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = `merged_${Date.now()}.pdf`;

      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="([^"]+)"/);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1];
        }
      }

      const filesMerged = parseInt(response.headers.get('X-Files-Merged') || files.length.toString());

      // Convert response to blob and download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(url);

      return {
        success: true,
        filename,
        filesMerged,
        size: blob.size,
        type: blob.type
      };
    } catch (error) {
      throw error;
    }
  },

  getStatus: (operationId: string) =>
    apiClient.request(`/api/pdf/status/${operationId}`),
};

// Image operations
export const imageApi = {
  convert: (file: File, format: string, quality?: number) =>
    apiClient.uploadFile('/api/image/convert', file, { format, quality }),

  compress: (file: File, quality?: number, format?: string) =>
    apiClient.uploadFile('/api/image/compress', file, { quality, format }),

  resize: (file: File, width?: number, height?: number, fit?: string) =>
    apiClient.uploadFile('/api/image/resize', file, { width, height, fit }),

  batchProcess: (
    files: File[],
    operation: 'convert' | 'compress' | 'resize',
    format?: string,
    quality?: number,
    width?: number,
    height?: number
  ) =>
    apiClient.uploadFiles('/api/image/batch', files, {
      operation,
      format,
      quality,
      width,
      height,
    }),

  getStatus: (operationId: string) =>
    apiClient.request(`/api/image/status/${operationId}`),

  download: (downloadUrl: string, filename: string) =>
    apiClient.downloadFile(`${API_BASE_URL}${downloadUrl}`, filename),
};

// File operations
export const fileApi = {
  getInfo: (file: File) =>
    apiClient.uploadFile('/api/file/info', file),

  getBatchInfo: (files: File[]) =>
    apiClient.uploadFiles('/api/file/batch-info', files),

  validate: (file: File, maxSize?: number, allowedTypes?: string[]) =>
    apiClient.uploadFile('/api/file/validate', file, { maxSize, allowedTypes }),

  getStatus: (operationId: string) =>
    apiClient.request(`/api/file/status/${operationId}`),
};

// Health check
export const healthApi = {
  check: () => apiClient.request('/api/health'),
};

// Utility functions
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const formatDuration = (ms: number): string => {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) {
    return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  }
  return `${seconds}s`;
};

export const getFileExtension = (filename: string): string => {
  return filename.split('.').pop()?.toLowerCase() || '';
};

export const isImageFile = (file: File): boolean => {
  return file.type.startsWith('image/');
};

export const isPdfFile = (file: File): boolean => {
  return file.type === 'application/pdf' || getFileExtension(file.name) === 'pdf';
};

export const isOfficeDocument = (file: File): boolean => {
  const officeTypes = [
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.ms-powerpoint',
  ];
  return officeTypes.includes(file.type);
};

export default apiClient;