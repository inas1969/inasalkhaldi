import React from 'react';

export enum MediaType {
  GIF = 'GIF',
  VIDEO = 'VIDEO',
  UNKNOWN = 'UNKNOWN'
}

export enum UploadStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface ScientificAnalysis {
  quantitative: {
    objectCounts: { [object: string]: number };
    colorDistribution: { color: string; percentage: number }[];
    motionAnalysis: {
      activityLevel: number; // 0-100
      dominantMotion: string;
      motionIntensity: number;
    };
    temporalAnalysis: {
      duration: number;
      keyFrames: number;
      sceneChanges: number;
    };
  };
  qualitative: {
    complexity: {
      visualComplexity: number;
      informationDensity: number;
      cognitiveLoad: number;
    };
    educationalValue: {
      clarity: number;
      engagement: number;
      educationalLevel: 'elementary' | 'middle' | 'high' | 'university' | 'professional';
    };
  };
  recommendations: {
    forStudents: string[];
    forTeachers: string[];
    forProfessionals: string[];
  };
  statistics: {
    mostFrequentElements: string[];
    uniquenessScore: number;
    technicalQuality: number;
  };
}

export interface AnalysisResult {
  description: string;
  tags: string[];
  mood: string;
  confidence?: number;
  scientific?: ScientificAnalysis;
}

export type AIResponse = AnalysisResult;
export interface AIAnalysis extends AnalysisResult {}

export interface MediaFile {
  id: string;
  file: File;
  url: string;
  type: MediaType;
  status: UploadStatus;
  progress: number;
  analysis?: AnalysisResult | null;
}

export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface MediaPreviewProps extends ComponentProps {
  media: MediaFile | null;
}

export interface DropzoneProps extends ComponentProps {
  onFilesUpload: (files: File[]) => void;
}

export interface MediaListProps extends ComponentProps {
  files: MediaFile[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}