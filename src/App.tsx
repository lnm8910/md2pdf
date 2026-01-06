import { useState, useRef } from 'react';
import { Header } from './components/Header';
import { FileUploader } from './components/FileUploader';
import { MarkdownEditor } from './components/MarkdownEditor';
import { ExportDialog } from './components/ExportDialog';
import { useMarkdownFile } from './hooks/useMarkdownFile';
import { usePdfExport } from './hooks/usePdfExport';
import type { ViewMode, PdfOptions } from './types';

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [showExportDialog, setShowExportDialog] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const { content, fileName, error, isLoading, loadFile, setContent, clearFile } =
    useMarkdownFile();

  const { isExporting, exportToPdf } = usePdfExport();

  const handleExport = async (options: PdfOptions) => {
    const previewElement = document.querySelector(
      '.wmde-markdown'
    ) as HTMLElement | null;
    if (previewElement) {
      await exportToPdf(previewElement, fileName || 'document', options);
      setShowExportDialog(false);
    }
  };

  const hasContent = content.length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header
        fileName={fileName || null}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onExport={() => setShowExportDialog(true)}
        onClear={clearFile}
        hasContent={hasContent}
      />

      <main className="flex-1 flex flex-col">
        {!hasContent ? (
          <div className="flex-1 flex items-center justify-center">
            <FileUploader
              onFileUpload={loadFile}
              isLoading={isLoading}
              error={error}
            />
          </div>
        ) : (
          <div className="flex-1 flex flex-col p-4">
            <MarkdownEditor
              ref={previewRef}
              content={content}
              onChange={setContent}
              viewMode={viewMode}
            />
          </div>
        )}
      </main>

      <ExportDialog
        isOpen={showExportDialog}
        onClose={() => setShowExportDialog(false)}
        onExport={handleExport}
        isExporting={isExporting}
      />
    </div>
  );
}

export default App;
