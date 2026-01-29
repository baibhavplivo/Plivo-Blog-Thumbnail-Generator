'use client';

import { clsx } from 'clsx';
import { DownloadFormat } from '@/types';

interface DownloadPanelProps {
  format: DownloadFormat;
  onFormatChange: (format: DownloadFormat) => void;
  onDownload: () => void;
  isGenerating: boolean;
}

export function DownloadPanel({
  format,
  onFormatChange,
  onDownload,
  isGenerating,
}: DownloadPanelProps) {
  const formats: { value: DownloadFormat; label: string }[] = [
    { value: 'png', label: 'PNG' },
    { value: 'jpg', label: 'JPG' },
  ];

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-700">Download Format</h3>
        <div className="flex gap-2">
          {formats.map((f) => (
            <button
              key={f.value}
              onClick={() => onFormatChange(f.value)}
              className={clsx(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                format === f.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onDownload}
        disabled={isGenerating}
        className={clsx(
          'w-full px-6 py-3 rounded-lg font-medium transition-all duration-200',
          'bg-blue-600 text-white hover:bg-blue-700',
          'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          isGenerating && 'opacity-50 cursor-not-allowed'
        )}
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Generating...
          </span>
        ) : (
          'Download Thumbnail'
        )}
      </button>
    </div>
  );
}
