'use client';

import { useState, useCallback } from 'react';
import { ThumbnailState, DownloadFormat } from '@/types';
import { templates } from '@/lib/templates';

const initialState: ThumbnailState = {
  templateId: templates[0].id,
  headline: '',
  subtitle: '',
  showLogo: true,
  downloadFormat: 'png',
};

export function useThumbnailState() {
  const [state, setState] = useState<ThumbnailState>(initialState);

  const setTemplateId = useCallback((templateId: string) => {
    setState((prev) => ({ ...prev, templateId }));
  }, []);

  const setHeadline = useCallback((headline: string) => {
    setState((prev) => ({ ...prev, headline }));
  }, []);

  const setSubtitle = useCallback((subtitle: string) => {
    setState((prev) => ({ ...prev, subtitle }));
  }, []);

  const setShowLogo = useCallback((showLogo: boolean) => {
    setState((prev) => ({ ...prev, showLogo }));
  }, []);

  const setDownloadFormat = useCallback((downloadFormat: DownloadFormat) => {
    setState((prev) => ({ ...prev, downloadFormat }));
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  return {
    state,
    setTemplateId,
    setHeadline,
    setSubtitle,
    setShowLogo,
    setDownloadFormat,
    reset,
  };
}
