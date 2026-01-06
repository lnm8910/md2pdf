import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import clsx from 'clsx';

interface FileUploaderProps {
  onFileUpload: (file: File) => void;
  isLoading: boolean;
  error: string | null;
}

export function FileUploader({
  onFileUpload,
  isLoading,
  error,
}: FileUploaderProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileUpload(acceptedFiles[0]);
      }
    },
    [onFileUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/markdown': ['.md', '.markdown'],
    },
    maxFiles: 1,
    disabled: isLoading,
  });

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <div
        {...getRootProps()}
        className={clsx(
          'border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors',
          {
            'border-blue-500 bg-blue-50': isDragActive,
            'border-gray-300 hover:border-gray-400 bg-gray-50': !isDragActive,
            'opacity-50 cursor-not-allowed': isLoading,
          }
        )}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center gap-4">
          <svg
            className={clsx('w-16 h-16', {
              'text-blue-500': isDragActive,
              'text-gray-400': !isDragActive,
            })}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>

          {isLoading ? (
            <p className="text-gray-600">Loading file...</p>
          ) : isDragActive ? (
            <p className="text-blue-600 font-medium">Drop the file here...</p>
          ) : (
            <>
              <p className="text-gray-600">
                <span className="font-medium text-blue-600">
                  Click to upload
                </span>{' '}
                or drag and drop
              </p>
              <p className="text-sm text-gray-500">
                Markdown files only (.md, .markdown)
              </p>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}
