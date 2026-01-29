'use client';

import { useRef } from 'react';
import { TemplateSelector } from './TemplateSelector';
import { TextInputPanel } from './TextInputPanel';
import { LogoToggle } from './LogoToggle';
import { ThumbnailPreview } from './ThumbnailPreview';
import { DownloadPanel } from './DownloadPanel';
import { useThumbnailState } from '@/hooks/useThumbnailState';
import { useImageGeneration } from '@/hooks/useImageGeneration';
import { templates, getTemplateById } from '@/lib/templates';

export function ThumbnailGenerator() {
  const previewRef = useRef<HTMLDivElement>(null);

  const {
    state,
    setTemplateId,
    setHeadline,
    setSubtitle,
    setShowLogo,
    setDownloadFormat,
  } = useThumbnailState();

  const { generateAndDownload, isGenerating, error } = useImageGeneration({
    previewRef,
  });

  const currentTemplate = getTemplateById(state.templateId);

  const handleDownload = () => {
    const filename = state.headline
      ? `plivo-${state.headline.slice(0, 30).replace(/\s+/g, '-').toLowerCase()}`
      : 'plivo-thumbnail';
    generateAndDownload(state.downloadFormat, filename);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'var(--font-sora), sans-serif' }}>
          Plivo Blog Thumbnail Generator
        </h1>
        <p className="text-gray-600">
          Create beautiful 16:9 thumbnails for your blog posts
        </p>
      </header>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Controls Panel */}
        <div className="space-y-6 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <TemplateSelector
            templates={templates}
            selectedId={state.templateId}
            onSelect={setTemplateId}
          />

          <TextInputPanel
            headline={state.headline}
            subtitle={state.subtitle}
            onHeadlineChange={setHeadline}
            onSubtitleChange={setSubtitle}
          />

          <LogoToggle
            showLogo={state.showLogo}
            onToggle={setShowLogo}
          />

          <DownloadPanel
            format={state.downloadFormat}
            onFormatChange={setDownloadFormat}
            onDownload={handleDownload}
            isGenerating={isGenerating}
          />

          {error && (
            <p className="text-red-500 text-sm">{error}</p>
          )}
        </div>

        {/* Preview Panel */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <ThumbnailPreview
            ref={previewRef}
            template={currentTemplate}
            headline={state.headline}
            subtitle={state.subtitle}
            showLogo={state.showLogo}
          />
        </div>
      </div>
    </div>
  );
}
