export interface ImageFile {
  name: string;
  path: string;
  size: number;
  format: string;
  dimensions?: { width: number; height: number };
}

export interface ProcessOptions {
  inputFolder: string;
  outputFolder: string;
  files: string[];
  operation: 'compress' | 'convert' | 'both';
  outputFormat?: 'jpg' | 'png' | 'webp' | 'avif';
  quality?: number;
  resize?: { width?: number; height?: number; fit?: 'cover' | 'contain' | 'fill' };
  renamePattern?: 'keep' | 'uuid' | 'prefix' | 'date';
  renamePrefix?: string;
  removeExif?: boolean;
  createSubfolders?: boolean;
}

export interface ProcessProgress {
  completed: number;
  total: number;
  file: string;
}

export interface ProcessResult {
  success: boolean;
  cancelled: boolean;
  outputFolder: string;
  processed: Array<{
    original: string;
    output: string;
    originalSize: number;
    newSize: number;
    compressionRatio: number;
  }>;
  skipped: Array<{
    file: string;
    reason: 'sameFormat' | 'notSmaller';
    output?: string;
  }>;
  errors: Array<{
    file: string;
    error: string;
    reason?: 'unsupportedFormat' | 'unsupportedPages' | 'unreadable';
  }>;
  stats: {
    totalFiles: number;
    processedFiles: number;
    skippedFiles: number;
    errorFiles: number;
    totalOriginalSize: number;
    totalNewSize: number;
    totalSaved: number;
    skippedCopySize: number;
    compressionRatio: number;
    duration: number;
  };
}

export interface CompanyInfo {
  name: string;
  nameAr: string;
  website: string;
  email: string;
  phone: string;
  address: string;
}

declare global {
  interface Window {
    electronAPI: {
      minimizeWindow: () => Promise<void>;
      maximizeWindow: () => Promise<void>;
      closeWindow: () => Promise<void>;
      isWindowMaximized: () => Promise<boolean>;
      onWindowMaximized: (listener: (maximized: boolean) => void) => () => void;
      selectFolder: () => Promise<string | undefined>;
      selectOutputFolder: () => Promise<string | undefined>;
      scanFolder: (folderPath: string) => Promise<ImageFile[]>;
      readThumbnail: (filePath: string) => Promise<string | null>;
      processImages: (options: ProcessOptions) => Promise<ProcessResult>;
      onProcessProgress: (listener: (progress: ProcessProgress) => void) => () => void;
      cancelProcessing: () => Promise<void>;
      openOutputFolder: () => Promise<void>;
      saveReport: () => Promise<boolean>;
      openContact: (contact: 'website' | 'email' | 'phone') => Promise<void>;
      getVersion: () => Promise<string>;
      getCompanyInfo: () => Promise<CompanyInfo>;
    };
  }
}

export function validRenamePrefix(prefix: string) {
  return prefix.length <= 80 && !/[<>:"/\\|?*\u0000-\u001f]/.test(prefix) && !/[. ]$/.test(prefix);
}

export {};
