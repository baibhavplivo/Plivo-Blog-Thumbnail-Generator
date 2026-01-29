'use client';

import { clsx } from 'clsx';
import { MAX_HEADLINE_LENGTH, MAX_SUBTITLE_LENGTH } from '@/lib/constants';

interface TextInputPanelProps {
  headline: string;
  subtitle: string;
  onHeadlineChange: (value: string) => void;
  onSubtitleChange: (value: string) => void;
}

export function TextInputPanel({
  headline,
  subtitle,
  onHeadlineChange,
  onSubtitleChange,
}: TextInputPanelProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <label htmlFor="headline" className="block text-sm font-medium text-gray-700">
            Headline
          </label>
          <span className={clsx(
            'text-xs',
            headline.length > MAX_HEADLINE_LENGTH ? 'text-red-500' : 'text-gray-400'
          )}>
            {headline.length}/{MAX_HEADLINE_LENGTH}
          </span>
        </div>
        <input
          id="headline"
          type="text"
          value={headline}
          onChange={(e) => onHeadlineChange(e.target.value)}
          placeholder="Enter your blog title..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        />
      </div>

      <div className="space-y-1">
        <div className="flex justify-between items-center">
          <label htmlFor="subtitle" className="block text-sm font-medium text-gray-700">
            Subtitle
          </label>
          <span className={clsx(
            'text-xs',
            subtitle.length > MAX_SUBTITLE_LENGTH ? 'text-red-500' : 'text-gray-400'
          )}>
            {subtitle.length}/{MAX_SUBTITLE_LENGTH}
          </span>
        </div>
        <input
          id="subtitle"
          type="text"
          value={subtitle}
          onChange={(e) => onSubtitleChange(e.target.value)}
          placeholder="Add a subtitle or tagline..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
        />
      </div>
    </div>
  );
}
