import React, { useState, useRef, useEffect } from 'react';
import { MediaPreviewProps, MediaType } from '../types';
import { Play, Pause, ZoomIn, ZoomOut, Maximize2, Download, Share2, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const MediaPreview: React.FC<MediaPreviewProps> = ({ media, className }) => {
  const { t } = useTranslation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [isShared, setIsShared] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setZoom(1);
    setIsPlaying(false);
    setIsShared(false);
  }, [media]);

  if (!media) {
    return (
        <div className={`${className} flex flex-col items-center justify-center bg-gray-50 border-2 border-dashed border-gray-200 text-gray-400`}>
            <p>{t('noMedia')}</p>
        </div>
    )
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleZoom = (delta: number) => {
    setZoom(prev => Math.max(0.5, Math.min(3, prev + delta)));
  };

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = media.url;
    a.download = media.file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleShare = () => {
    // In a real app, this would share the uploaded URL from the server.
    // Here we just copy the file name or object URL as a placeholder.
    navigator.clipboard.writeText(window.location.href); 
    setIsShared(true);
    setTimeout(() => setIsShared(false), 2000);
  };

  return (
    <div className={`${className} relative bg-slate-900 flex items-center justify-center overflow-hidden group`}>
        <div 
          className="relative transition-transform duration-200 ease-out flex items-center justify-center h-full w-full"
          style={{ transform: `scale(${zoom})` }}
        >
          {media.type === MediaType.VIDEO ? (
            <video 
              ref={videoRef}
              src={media.url}
              className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
              loop
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onClick={togglePlay}
            />
          ) : (
            <img 
              src={media.url} 
              alt="Preview" 
              className="max-h-full max-w-full object-contain rounded-lg select-none shadow-2xl"
            />
          )}
          
          {/* Video Play Overlay */}
          {media.type === MediaType.VIDEO && !isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors pointer-events-none">
              <div className="bg-white/20 backdrop-blur-md rounded-full p-4 shadow-lg border border-white/30">
                <Play className="w-8 h-8 text-white fill-current pl-1" />
              </div>
            </div>
          )}
        </div>

        {/* Floating Controls */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-md border border-white/10 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          {media.type === MediaType.VIDEO && (
            <button onClick={togglePlay} className="p-2 hover:bg-white/20 rounded-full transition-colors text-white" title={isPlaying ? "Pause" : "Play"}>
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
          )}
          
          <div className="w-px h-4 bg-white/20 mx-1"></div>

          <button onClick={() => handleZoom(-0.1)} className="p-2 hover:bg-white/20 rounded-full transition-colors text-white" title="Zoom Out">
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono w-10 text-center text-white select-none">{Math.round(zoom * 100)}%</span>
          <button onClick={() => handleZoom(0.1)} className="p-2 hover:bg-white/20 rounded-full transition-colors text-white" title="Zoom In">
            <ZoomIn className="w-4 h-4" />
          </button>
          
           <div className="w-px h-4 bg-white/20 mx-1"></div>
           
           <button onClick={() => setZoom(1)} className="p-2 hover:bg-white/20 rounded-full transition-colors text-white" title="Reset Zoom">
            <Maximize2 className="w-4 h-4" />
          </button>

          <div className="w-px h-4 bg-white/20 mx-1"></div>

          <button onClick={handleDownload} className="p-2 hover:bg-white/20 rounded-full transition-colors text-white" title={t('download')}>
            <Download className="w-4 h-4" />
          </button>
          
          <button onClick={handleShare} className="p-2 hover:bg-white/20 rounded-full transition-colors text-white" title={t('share')}>
            {isShared ? <Check className="w-4 h-4 text-green-400" /> : <Share2 className="w-4 h-4" />}
          </button>
        </div>
    </div>
  );
};