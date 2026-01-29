'use client';

import { clsx } from 'clsx';
import { Template } from '@/types';

interface TemplateSelectorProps {
  templates: Template[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function TemplateSelector({ templates, selectedId, onSelect }: TemplateSelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-gray-700">Choose Template</h3>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelect(template.id)}
            className={clsx(
              'flex-shrink-0 w-32 h-20 rounded-lg overflow-hidden',
              'transition-all duration-200 transform hover:scale-105',
              'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
              selectedId === template.id && 'ring-2 ring-blue-500 ring-offset-2'
            )}
            style={{ background: template.background }}
            title={template.name}
          >
            <span className="sr-only">{template.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
