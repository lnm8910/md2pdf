import { useState, useCallback } from 'react';
import { pdfService } from '../services/pdfService';
import type { PdfOptions } from '../types';

export function usePdfExport() {
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const exportToPdf = useCallback(
    async (
      element: HTMLElement | null,
      filename: string,
      options?: Partial<PdfOptions>
    ) => {
      if (!element) {
        setError('No content to export');
        return;
      }

      setIsExporting(true);
      setError(null);

      try {
        const fullOptions = {
          ...pdfService.getDefaultOptions(),
          ...options,
        };
        await pdfService.generatePdf(element, filename, fullOptions);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to export PDF');
      } finally {
        setIsExporting(false);
      }
    },
    []
  );

  return {
    isExporting,
    error,
    exportToPdf,
    clearError: () => setError(null),
  };
}
