// API configuration and utilities
import { API_ENDPOINTS, DOWNLOAD_TEMPLATES, API_URLS } from './constants';
import { saveAs } from 'file-saver';

const API_BASE_URL = API_URLS.default;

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
  convertToWord: async (file: File): Promise<{
    success: boolean;
    filename: string;
    size: number;
    type: string;
    blob: Blob;
  }> => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.pdf.toWord}`, {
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
      let filename = DOWNLOAD_TEMPLATES.pdfConverted(file.name);

      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="([^"]+)"/);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1];
        }
      }

      // Convert response to blob and return it without auto-downloading
      const blob = await response.blob();

      if (blob.size === 0) {
        throw new Error('Server returned empty file');
      }

      return {
        success: true,
        filename,
        size: blob.size,
        type: blob.type,
        blob: blob
      };
    } catch (error) {
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Please check your internet connection and try again');
      }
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
    blob: Blob;
  }> => {
    const formData = new FormData();
    formData.append('file', file);
    if (quality) {
      formData.append('quality', quality);
    }

    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.pdf.compress}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Compression failed');
      }

      // Get filename and metadata from headers
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = DOWNLOAD_TEMPLATES.pdfCompressed(file.name);

      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="([^"]+)"/);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1];
        }
      }

      const originalSize = parseInt(response.headers.get('X-Original-Size') || '0', 10);
      const compressedSize = parseInt(response.headers.get('X-Compressed-Size') || '0', 10);
      const compressionRatio = parseInt(response.headers.get('X-Compression-Ratio') || '0', 10);

      // Convert response to blob and return it without auto-downloading
      const blob = await response.blob();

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
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.pdf.merge}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Merge failed');
      }

      // Get filename from response
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = DOWNLOAD_TEMPLATES.pdfMerged();

      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="([^"]+)"/);
        if (filenameMatch && filenameMatch[1]) {
          filename = filenameMatch[1];
        }
      }

      const filesMerged = parseInt(response.headers.get('X-Files-Merged') || files.length.toString());

      // Convert response to blob and download
      const blob = await response.blob();
      saveAs(blob, filename);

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