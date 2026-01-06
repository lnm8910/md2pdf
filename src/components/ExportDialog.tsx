import { useState } from 'react';
import type { PdfOptions } from '../types';
import { pdfService } from '../services/pdfService';

interface ExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (options: PdfOptions) => void;
  isExporting: boolean;
}

export function ExportDialog({
  isOpen,
  onClose,
  onExport,
  isExporting,
}: ExportDialogProps) {
  const [options, setOptions] = useState<PdfOptions>(
    pdfService.getDefaultOptions()
  );

  if (!isOpen) return null;

  const handleExport = () => {
    onExport(options);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Export to PDF
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Paper Size
              </label>
              <select
                value={options.paperSize}
                onChange={(e) =>
                  setOptions({
                    ...options,
                    paperSize: e.target.value as PdfOptions['paperSize'],
                  })
                }
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="a4">A4</option>
                <option value="letter">Letter</option>
                <option value="legal">Legal</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Orientation
              </label>
              <select
                value={options.orientation}
                onChange={(e) =>
                  setOptions({
                    ...options,
                    orientation: e.target.value as PdfOptions['orientation'],
                  })
                }
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Font Size
              </label>
              <select
                value={options.fontSize}
                onChange={(e) =>
                  setOptions({
                    ...options,
                    fontSize: e.target.value as PdfOptions['fontSize'],
                  })
                }
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="small">Small (12px)</option>
                <option value="medium">Medium (14px)</option>
                <option value="large">Large (16px)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Margins (mm)
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Top
                  </label>
                  <input
                    type="number"
                    value={options.margins.top}
                    onChange={(e) =>
                      setOptions({
                        ...options,
                        margins: {
                          ...options.margins,
                          top: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    min="0"
                    max="50"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Bottom
                  </label>
                  <input
                    type="number"
                    value={options.margins.bottom}
                    onChange={(e) =>
                      setOptions({
                        ...options,
                        margins: {
                          ...options.margins,
                          bottom: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    min="0"
                    max="50"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Left
                  </label>
                  <input
                    type="number"
                    value={options.margins.left}
                    onChange={(e) =>
                      setOptions({
                        ...options,
                        margins: {
                          ...options.margins,
                          left: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    min="0"
                    max="50"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Right
                  </label>
                  <input
                    type="number"
                    value={options.margins.right}
                    onChange={(e) =>
                      setOptions({
                        ...options,
                        margins: {
                          ...options.margins,
                          right: Number(e.target.value),
                        },
                      })
                    }
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    min="0"
                    max="50"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isExporting}
            className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isExporting ? (
              <>
                <svg
                  className="animate-spin h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Exporting...
              </>
            ) : (
              'Export PDF'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
