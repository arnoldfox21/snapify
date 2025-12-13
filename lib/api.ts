// API configuration and utilities
import { API_ENDPOINTS, DOWNLOAD_TEMPLATES, API_URLS } from './constants';
import { saveAs } from 'file-saver';

export const API_BASE_URL = API_URLS.default || 'http://localhost:3001';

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
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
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

  public async requestBlob(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<Blob> {
    const url = `${this.baseUrl}${endpoint}`;

    try {
      const response = await fetch(url, {
        headers: {
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        // Try to parse error as JSON even if we expected blob
        const errorData = await response.json().catch(() => ({}));
        throw new ApiError(
          errorData.error || errorData.message || 'Request failed',
          response.status,
          errorData.operationId
        );
      }

      const blob = await response.blob();

      // Attach headers to blob (custom property) for filename extraction if needed
      // Note: Blob is immutable, so we can't attach properties easily without a wrapper or just relying on side-channel params.
      // But for simple consistency, we just return blob.
      // Consumers might need headers (like Content-Disposition). 
      // Current implementation of hooks using fetch extracts filename from headers.
      // If we strictly return Blob, we lose headers. 
      // We might need to return { blob, filename } or similar.

      return blob;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        error instanceof Error ? error.message : 'Unknown error'
      );
    }
  }

  // Request that returns both Blob and Headers (needed for filename extraction)
  public async requestBlobWithHeaders(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<{ blob: Blob; filename?: string; headers: Headers }> {
    const url = `${this.baseUrl}${endpoint}`;

    try {
      const response = await fetch(url, {
        headers: {
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new ApiError(
          errorData.error || errorData.message || 'Request failed',
          response.status,
          errorData.operationId
        );
      }

      const blob = await response.blob();

      // Extract filename
      // Get filename from header or generate one
      const contentDisposition = response.headers.get('Content-Disposition');
      const filename = contentDisposition?.split('filename="')[1]?.split('"')[0];

      return { blob, filename, headers: response.headers };
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(
        error instanceof Error ? error.message : 'Unknown error'
      );
    }
  }

  // File upload helper returning Blob
  async uploadFileBlob(
    endpoint: string,
    file: File,
    additionalData?: Record<string, unknown>
  ): Promise<{ blob: Blob; filename?: string; headers: Headers }> {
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

    return this.requestBlobWithHeaders(endpoint, {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
  }

  // Multiple files upload helper returning Blob
  async uploadFilesBlob(
    endpoint: string,
    files: File[],
    additionalData?: Record<string, unknown>
  ): Promise<{ blob: Blob; filename?: string; headers: Headers }> {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });

    // Add additional form data
    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value.toString());
        }
      });
    }

    return this.requestBlobWithHeaders(endpoint, {
      method: 'POST',
      body: formData,
      headers: {}, // Let browser set Content-Type for FormData
    });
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
        const errorMsg = `Download failed: ${response.statusText} (${response.status})`;
        throw new Error(errorMsg);
      }

      const blob = await response.blob();

      // Check if blob is empty or corrupted
      if (blob.size === 0) {
        throw new Error('Downloaded file is empty or corrupted');
      }

      saveAs(blob, filename || 'download');
    } catch (error) {
      // Handle specific error types
      if (error instanceof TypeError) {
        throw new ApiError('Network error: Please check your internet connection and try again');
      } else if (error instanceof Error && error.message?.includes('Failed to fetch')) {
        throw new ApiError('Network error: Unable to reach server. Please check your internet connection.');
      } else if (error instanceof Error && error.message?.includes('connection')) {
        throw new ApiError('Connection error: Please check your internet connection and try again.');
      }

      const finalError = error instanceof Error ? error.message : 'Download failed';
      throw new ApiError(finalError);
    }
  }
}

// Create default API client
const apiClient = new ApiClient();

// PDF operations
export const pdfApi = {
  convertToWord: async (file: File, token: string): Promise<{
    success: boolean;
    filename: string;
    size: number;
    type: string;
    blob: Blob;
  }> => {
    try {
      const { blob, filename: responseFilename } = await apiClient.uploadFileBlob(
        API_ENDPOINTS.pdf.toWord,
        file,
        { token }
      );

      // Determine filename
      const filename = responseFilename || DOWNLOAD_TEMPLATES.pdfConverted(file.name);

      if (blob.size === 0) {
        throw new ApiError('Server returned empty file');
      }

      return {
        success: true,
        filename,
        size: blob.size,
        type: blob.type,
        blob: blob
      };
    } catch (error) {
      throw error;
    }
  },

  compress: async (file: File, quality: 'low' | 'medium' | 'high' | undefined, token: string): Promise<{
    success: boolean;
    filename: string;
    originalSize: number;
    compressedSize: number;
    compressionRatio: number;
    size: number;
    type: string;
    blob: Blob;
  }> => {
    try {
      const { blob, filename: responseFilename, headers } = await apiClient.uploadFileBlob(
        API_ENDPOINTS.pdf.compress,
        file,
        { quality, token }
      );

      const filename = responseFilename || DOWNLOAD_TEMPLATES.pdfCompressed(file.name);

      const originalSize = parseInt(headers.get('X-Original-Size') || '0', 10);
      const compressedSize = parseInt(headers.get('X-Compressed-Size') || '0', 10);
      const compressionRatio = parseInt(headers.get('X-Compression-Ratio') || '0', 10);

      return {
        success: true,
        filename,
        originalSize,
        compressedSize,
        compressionRatio,
        size: blob.size,
        type: blob.type,
        blob
      };
    } catch (error) {
      throw error;
    }
  },

  merge: async (files: File[], token: string): Promise<{
    success: boolean;
    filename: string;
    filesMerged: number;
    size: number;
    type: string;
    data: Blob;
  }> => {
    try {
      const { blob, filename: responseFilename, headers } = await apiClient.uploadFilesBlob(
        API_ENDPOINTS.pdf.merge,
        files,
        { token }
      );

      const filename = responseFilename || DOWNLOAD_TEMPLATES.pdfMerged();
      const filesMerged = parseInt(headers.get('X-Files-Merged') || files.length.toString());

      return {
        success: true,
        filename,
        filesMerged,
        size: blob.size,
        type: blob.type,
        data: blob
      };
    } catch (error) {
      throw error;
    }
  },

  protect: async (file: File, password: string, token: string): Promise<{
    success: boolean;
    filename: string;
    size: number;
    type: string;
    data: Blob;
  }> => {
    try {
      const { blob, filename: responseFilename } = await apiClient.uploadFileBlob(
        API_ENDPOINTS.pdf.protect,
        file,
        { password, token }
      );

      const filename = responseFilename || `protected_${file.name}`;

      return {
        success: true,
        filename,
        size: blob.size,
        type: blob.type,
        data: blob
      };
    } catch (error) {
      throw error;
    }
  },

  unlock: async (file: File, password: string, token: string): Promise<{
    success: boolean;
    filename: string;
    size: number;
    type: string;
    data: Blob;
  }> => {
    try {
      const { blob, filename: responseFilename } = await apiClient.uploadFileBlob(
        API_ENDPOINTS.pdf.unlock,
        file,
        { password, token }
      );

      const filename = responseFilename || `unlocked_${file.name}`;

      return {
        success: true,
        filename,
        size: blob.size,
        type: blob.type,
        data: blob
      };
    } catch (error) {
      throw error;
    }
  },
};


// Utility functions
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};


export default apiClient;