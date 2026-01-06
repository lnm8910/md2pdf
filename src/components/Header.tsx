import type { ViewMode } from '../types';
import clsx from 'clsx';

interface HeaderProps {
  fileName: string | null;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onExport: () => void;
  onClear: () => void;
  hasContent: boolean;
}

export function Header({
  fileName,
  viewMode,
  onViewModeChange,
  onExport,
  onClear,
  hasContent,
}: HeaderProps) {
  const viewModes: { value: ViewMode; label: string }[] = [
    { value: 'edit', label: 'Edit' },
    { value: 'split', label: 'Split' },
    { value: 'preview', label: 'Preview' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold text-gray-900">MD to PDF</h1>
          {fileName && (
            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {fileName}.md
            </span>
          )}
        </div>

        {hasContent && (
          <div className="flex items-center gap-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              {viewModes.map((mode) => (
                <button
                  key={mode.value}
                  onClick={() => onViewModeChange(mode.value)}
                  className={clsx(
                    'px-3 py-1 text-sm rounded-md transition-colors',
                    {
                      'bg-white shadow text-gray-900':
                        viewMode === mode.value,
                      'text-gray-600 hover:text-gray-900':
                        viewMode !== mode.value,
                    }
                  )}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onClear}
                className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
              >
                Clear
              </button>
              <button
                onClick={onExport}
                className="px-4 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Export PDF
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
