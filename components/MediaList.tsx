import React from 'react';
import { UploadStatus, MediaType, MediaListProps } from '../types';
import { Trash2, FileVideo, Image as ImageIcon, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const UploadProgress: React.FC<{ progress: number; message: string }> = ({ progress, message }) => (
  <div className="upload-progress w-full mt-2">
    <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
      <div 
        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 ease-out"
        style={{ width: `${progress}%` }} 
      />
    </div>
    <div className="flex justify-between items-center mt-1">
      <span className="text-[10px] text-gray-400">{message}</span>
      <span className="text-[10px] font-bold text-purple-600">{Math.round(progress)}%</span>
    </div>
  </div>
);

export const MediaList: React.FC<MediaListProps> = ({ files, activeId, onSelect, onDelete, className }) => {
  const { t } = useTranslation();

  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-400 py-8">
        <p className="text-sm text-center whitespace-pre-line">
          {t('noFiles')}{'\n'}{t('startUpload')}
        </p>
      </div>
    );
  }

  const getProgressMessage = (progress: number) => {
    if (progress < 20) return t('statusUploading');
    if (progress < 60) return t('statusProcessing');
    if (progress < 90) return t('statusFinishing');
    return t('statusCompleted');
  };

  return (
    <div className={`overflow-y-auto custom-scrollbar ${className || ''}`}>
      {files.map((item) => (
        <div 
          key={item.id}
          onClick={() => onSelect(item.id)}
          className={`
            relative group flex flex-col p-3 rounded-xl border cursor-pointer transition-all duration-200 mb-3
            ${activeId === item.id 
              ? 'border-purple-400 bg-purple-50 shadow-sm ring-1 ring-purple-200' 
              : 'border-gray-100 bg-white hover:border-blue-200 hover:bg-blue-50/50'
            }
          `}
        >
          <div className="flex items-center gap-3">
            {/* Thumbnail */}
            <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200">
               {item.type === MediaType.VIDEO ? (
                 <video src={item.url} className="w-full h-full object-cover opacity-90" />
               ) : (
                 <img src={item.url} alt="Thumb" className="w-full h-full object-cover" />
               )}
               
               <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  {item.type === MediaType.VIDEO ? <FileVideo className="w-4 h-4 text-white drop-shadow-md" /> : <ImageIcon className="w-4 h-4 text-white drop-shadow-md" />}
               </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h4 className={`text-sm font-bold truncate ${activeId === item.id ? 'text-purple-700' : 'text-gray-700'}`}>
                {item.file.name}
              </h4>
              
              <div className="flex items-center gap-2 mt-0.5">
                {item.status === UploadStatus.COMPLETED && (
                  <span className="text-[10px] text-green-600 flex items-center gap-1 font-medium bg-green-50 px-1.5 rounded-md">
                    <CheckCircle2 className="w-3 h-3" /> {t('statusReady')}
                  </span>
                )}
                
                {item.status === UploadStatus.ERROR && (
                   <span className="text-[10px] text-red-500 flex items-center gap-1 font-medium">
                     <AlertCircle className="w-3 h-3" /> {t('statusError')}
                   </span>
                )}
                
                {item.status === UploadStatus.UPLOADING && (
                    <span className="text-[10px] text-blue-500 flex items-center gap-1 font-medium">
                        <Loader2 className="w-3 h-3 animate-spin" /> {t('statusUploading')}
                    </span>
                )}
                
                <span className="text-[10px] text-gray-400" dir="ltr">
                  {(item.file.size / (1024 * 1024)).toFixed(1)} MB
                </span>
              </div>
            </div>

            {/* Delete Action */}
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
              className="p-1.5 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Progress Bar */}
          {item.status === UploadStatus.UPLOADING && (
             <UploadProgress 
                progress={item.progress} 
                message={getProgressMessage(item.progress)} 
             />
          )}
        </div>
      ))}
    </div>
  );
};