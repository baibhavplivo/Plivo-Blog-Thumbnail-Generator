'use client';

import { clsx } from 'clsx';

interface LogoToggleProps {
  showLogo: boolean;
  onToggle: (show: boolean) => void;
}

export function LogoToggle({ showLogo, onToggle }: LogoToggleProps) {
  return (
    <label className="flex items-center gap-3 cursor-pointer py-2">
      <div className="relative">
        <input
          type="checkbox"
          className="sr-only"
          checked={showLogo}
          onChange={(e) => onToggle(e.target.checked)}
        />
        <div className={clsx(
          'w-11 h-6 rounded-full transition-colors duration-200',
          showLogo ? 'bg-green-500' : 'bg-gray-300'
        )} />
        <div className={clsx(
          'absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200',
          showLogo && 'translate-x-5'
        )} />
      </div>
      <span className="text-sm font-medium text-gray-700">Show Plivo Logo</span>
    </label>
  );
}
