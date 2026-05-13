'use client';

import { useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  label: string;
  accept?: string;
  error?: string;
  onChange: (file: File | null) => void;
  value?: File | null;
  onSubmit?: () => void;
  submitLabel?: string;
}

export function FileUpload({
  label,
  accept = 'image/jpeg,image/jpg,image/png',
  error,
  onChange,
  value,
  onSubmit,
  submitLabel = 'Upload',
}: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    onChange(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] || null;
    if (file) {
      onChange(file);
    }
  };

  const handleRemove = () => {
    onChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-3 block">
        {label}
      </label>
      
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'relative border-2 border-dashed rounded-lg px-8 py-2 text-center cursor-pointer transition-all',
          'hover:border-[#0078D4] hover:bg-blue-50',
          isDragging && 'border-[#0078D4] bg-blue-50',
          error && 'border-red-500',
          !error && !isDragging && 'border-gray-300'
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />

        {value ? (
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Upload className="w-5 h-5 text-[#0078D4]" />
              </div>
              <div className="text-left flex-1">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {value.name}
                </p>
                <p className="text-xs text-gray-500">
                  {(value.size / 1024).toFixed(2)} KB
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleRemove();
              }}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex justify-center">
              <div className="p-3 bg-gray-100 rounded-lg">
                <Upload className="w-6 h-6 text-gray-400" />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-500 mt-1">
                JPG, PNG or PDF (max. 10MB)
              </p>
            </div>
          </div>
        )}
      </div>

      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}

      {onSubmit && (
        <button
          type="button"
          onClick={onSubmit}
          disabled={!value}
          className="mt-6 w-full px-4 py-3 bg-[#0078D4] text-white rounded-lg font-medium hover:bg-[#0066A1] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {submitLabel}
        </button>
      )}
    </div>
  );
}
