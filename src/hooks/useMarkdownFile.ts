import { useState, useCallback } from 'react';
import { fileService } from '../services/fileService';
import type { FileUploadState } from '../types';

const initialState: FileUploadState = {
  file: null,
  content: '',
  fileName: '',
  error: null,
  isLoading: false,
};

export function useMarkdownFile() {
  const [state, setState] = useState<FileUploadState>(initialState);

  const loadFile = useCallback(async (file: File) => {
    const validation = fileService.validateFile(file);

    if (!validation.valid) {
      setState((prev) => ({
        ...prev,
        error: validation.error || 'Invalid file',
        isLoading: false,
      }));
      return;
    }

    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    try {
      const content = await fileService.readMarkdownFile(file);
      setState({
        file,
        content,
        fileName: fileService.getFileNameWithoutExtension(file.name),
        error: null,
        isLoading: false,
      });
    } catch (error) {
      setState((prev) => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Failed to read file',
        isLoading: false,
      }));
    }
  }, []);

  const setContent = useCallback((content: string) => {
    setState((prev) => ({
      ...prev,
      content,
    }));
  }, []);

  const clearFile = useCallback(() => {
    setState(initialState);
  }, []);

  return {
    ...state,
    loadFile,
    setContent,
    clearFile,
  };
}
