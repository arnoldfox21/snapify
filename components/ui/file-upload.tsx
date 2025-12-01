"use client";

import React, { useState, useRef, useCallback } from 'react';
import { Upload, X, File, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from './button';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // in bytes
  maxFiles?: number;
  onUpload: (files: File[]) => void;
  onError?: (error: string) => void;
  className?: string;
  disabled?: boolean;
  dragText?: string;
  uploadText?: string;
  showPreview?: boolean;
}

interface UploadedFile {
  file: File;
  id: string;
  preview?: string;
  status: 'uploading' | 'success' | 'error';
  error?: string;
}

export default function FileUpload({
  accept = '*/*',
  multiple = false,
  maxSize = 50 * 1024 * 1024, // 50MB default
  maxFiles = 10,
  onUpload,
  onError,
  className,
  disabled = false,
  dragText = 'Drop files here or click to browse',
  uploadText = 'Choose Files',
  showPreview = true
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateFiles = (files: File[]): { valid: File[]; errors: string[] } => {
    const errors: string[] = [];
    const valid: File[] = [];

    files.forEach((file, index) => {
      // Check file size
      if (file.size > maxSize) {
        errors.push(`${file.name} is too large (${formatFileSize(file.size)} > ${formatFileSize(maxSize)})`);
        return;
      }

      // Check file type if accept is specified
      if (accept !== '*/*') {
        const acceptedTypes = accept.split(',').map(type => type.trim());
        const fileType = file.type;
        const fileName = file.name.toLowerCase();

        const isAccepted = acceptedTypes.some(type => {
          if (type.startsWith('.')) {
            return fileName.endsWith(type.toLowerCase());
          }
          if (type.includes('*')) {
            const mainType = type.split('/')[0];
            return fileType.startsWith(mainType + '/');
          }
          return fileType === type || fileName.toLowerCase().endsWith(type.toLowerCase());
        });

        if (!isAccepted) {
          errors.push(`${file.name} is not a supported file type`);
          return;
        }
      }

      valid.push(file);
    });

    // Check file count limit
    if (multiple && valid.length > maxFiles) {
      errors.push(`Maximum ${maxFiles} files allowed`);
      valid.splice(maxFiles);
    }

    return { valid, errors };
  };

  const createPreview = useCallback((file: File): Promise<string | undefined> => {
    return new Promise((resolve) => {
      if (!showPreview) {
        resolve(undefined);
        return;
      }

      // Check if file is an image
      if (!file.type.startsWith('image/')) {
        resolve(undefined);
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        resolve(e.target?.result as string);
      };
      reader.onerror = () => {
        resolve(undefined);
      };
      reader.readAsDataURL(file);
    });
  }, [showPreview]);

  const processFiles = async (files: File[]) => {
    const { valid, errors } = validateFiles(files);

    if (errors.length > 0) {
      onError?.(errors.join(', '));
    }

    if (valid.length === 0) {
      return;
    }

    // Create uploaded file objects with status
    const newUploadedFiles: UploadedFile[] = valid.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      status: 'uploading' as const
    }));

    setUploadedFiles(prev => [...prev, ...newUploadedFiles]);

    // Generate previews for images
    for (const uploadedFile of newUploadedFiles) {
      const preview = await createPreview(uploadedFile.file);
      setUploadedFiles(prev =>
        prev.map(f => f.id === uploadedFile.id ? { ...f, preview } : f)
      );
    }

    // Call onUpload callback
    try {
      await onUpload(valid);

      // Update status to success
      setUploadedFiles(prev =>
        prev.map(f =>
          newUploadedFiles.find(nf => nf.id === f.id)
            ? { ...f, status: 'success' as const }
            : f
        )
      );
    } catch (error) {
      // Update status to error
      setUploadedFiles(prev =>
        prev.map(f =>
          newUploadedFiles.find(nf => nf.id === f.id)
            ? { ...f, status: 'error' as const, error: error instanceof Error ? error.message : 'Upload failed' }
            : f
        )
      );
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (disabled) return;

    const files = Array.from(e.dataTransfer.files);
    if (!multiple) {
      processFiles(files.slice(0, 1));
    } else {
      processFiles(files);
    }
  }, [disabled, multiple, processFiles]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (!multiple) {
      processFiles(files.slice(0, 1));
    } else {
      processFiles(files);
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [multiple, processFiles]);

  const handleClick = useCallback(() => {
    if (!disabled && fileInputRef.current) {
      fileInputRef.current.click();
    }
  }, [disabled]);

  const removeFile = useCallback((id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setUploadedFiles([]);
  }, []);

  return (
    <div className={cn("w-full space-y-4", className)}>
      {/* Upload Area */}
      <div
        className={cn(
          "relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
          isDragging
            ? "border-primary bg-primary/5"
            : "border-gray-300 hover:border-gray-400",
          disabled && "opacity-50 cursor-not-allowed",
          uploadedFiles.length > 0 && !multiple && "pointer-events-none"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          disabled={disabled}
        />

        <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />

        <div className="space-y-2">
          <p className="text-lg font-medium text-gray-900">
            {dragText}
          </p>
          <p className="text-sm text-gray-500">
            {uploadText} or drag and drop
          </p>
          {maxSize && (
            <p className="text-xs text-gray-400">
              Maximum file size: {formatFileSize(maxSize)}
            </p>
          )}
          {multiple && maxFiles && (
            <p className="text-xs text-gray-400">
              Maximum {maxFiles} files
            </p>
          )}
        </div>
      </div>

      {/* File List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-900">
              Uploaded Files ({uploadedFiles.length})
            </h3>
            {uploadedFiles.length > 1 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAll}
                className="text-gray-500 hover:text-gray-700"
              >
                Clear All
              </Button>
            )}
          </div>

          <div className="space-y-2">
            {uploadedFiles.map((uploadedFile) => (
              <div
                key={uploadedFile.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  {uploadedFile.preview ? (
                    <Image
                      src={uploadedFile.preview}
                      alt={uploadedFile.file.name}
                      className="h-10 w-10 object-cover rounded"
                    />
                  ) : (
                    <File className="h-10 w-10 text-gray-400" />
                  )}

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {uploadedFile.file.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(uploadedFile.file.size)}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    {uploadedFile.status === 'uploading' && (
                      <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
                    )}
                    {uploadedFile.status === 'success' && (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    )}
                    {uploadedFile.status === 'error' && (
                      <AlertCircle
                        className="h-4 w-4 text-red-500"
                        aria-label={uploadedFile.error}
                        data-tooltip={uploadedFile.error}
                      />
                    )}
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(uploadedFile.id)}
                  className="ml-2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}