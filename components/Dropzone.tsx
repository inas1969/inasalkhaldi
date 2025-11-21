import React, { useState, useRef } from 'react';
import { UploadCloud, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { DropzoneProps } from '../types';

const MAX_FILE_SIZE_MB = 50;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export const Dropzone: React.FC<DropzoneProps> = ({ onFilesUpload, className, children }) => {
  const { t } = useTranslation();
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
    setError(null);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndAddFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndAddFiles(Array.from(e.target.files));
    }
    // Reset input value to allow re-uploading same file if needed
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const validateAndAddFiles = (files: File[]) => {
    setError(null);
    const validTypes = [
      'image/gif', 
      'video/mp4', 'video/avi', 'video/quicktime', 'video/webm', 'video/x-msvideo'
    ];
    const validFiles: File[] = [];
    let hasInvalidType = false;
    let hasInvalidSize = false;

    files.forEach(file => {
      if (!validTypes.includes(file.type) && !file.type.startsWith('video/')) {
        hasInvalidType = true;
      } else if (file.size > MAX_FILE_SIZE_BYTES) {
        hasInvalidSize = true;
      } else {
        validFiles.push(file);
      }
    });

    if (hasInvalidType) {
      setError(t('errorType'));
    } else if (hasInvalidSize) {
      setError(t('errorSize'));
    }
    
    if (validFiles.length > 0) {
      onFilesUpload(validFiles);
    }
  };

  const handleContainerClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className={`${className || ''} relative transition-all duration-300 ease-in-out
        ${isDragging 
          ? 'border-blue-400 bg-blue-50 scale-[1.01] ring-4 ring-blue-100' 
          : ''
        } ${error ? 'border-red-300 bg-red-50' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleContainerClick}
    >
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        multiple
        accept="image/gif,video/*"
        onChange={handleFileInput}
      />
      
      {error && (
        <div className="absolute top-4 left-0 right-0 mx-auto w-fit px-4 py-2 bg-red-100 text-red-600 text-xs rounded-full flex items-center justify-center gap-2 z-20 shadow-md animate-fade-in">
           <AlertCircle className="w-4 h-4" /> {error}
        </div>
      )}

      {children ? (
        children
      ) : (
        <div className="flex flex-col items-center justify-center space-y-4 pointer-events-none py-12">
           <div className={`p-4 rounded-3xl transition-transform duration-500 bg-indigo-50 text-primary ${isDragging ? 'animate-bounce' : ''}`}>
             <UploadCloud className="w-12 h-12" />
           </div>
           <div className="space-y-2 text-center">
             <h3 className="text-xl font-bold text-gray-800">{t('dragDrop')}</h3>
             <p className="text-gray-500">{t('supportedFormats')}</p>
           </div>
        </div>
      )}
    </div>
  );
};