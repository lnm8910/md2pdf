export interface PdfOptions {
  paperSize: 'a4' | 'letter' | 'legal';
  orientation: 'portrait' | 'landscape';
  margins: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  fontSize: 'small' | 'medium' | 'large';
}

export interface FileUploadState {
  file: File | null;
  content: string;
  fileName: string;
  error: string | null;
  isLoading: boolean;
}

export type ViewMode = 'edit' | 'split' | 'preview';
