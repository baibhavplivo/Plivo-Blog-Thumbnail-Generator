'use client';

import { useState, useCallback, RefObject } from 'react';
import html2canvas from 'html2canvas';
import { DownloadFormat } from '@/types';
import { THUMBNAIL_WIDTH, THUMBNAIL_HEIGHT } from '@/lib/constants';

interface UseImageGenerationOptions {
  previewRef: RefObject<HTMLDivElement | null>;
}

export function useImageGeneration({ previewRef }: UseImageGenerationOptions) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateAndDownload = useCallback(async (
    format: DownloadFormat,
    filename: string = 'plivo-thumbnail'
  ) => {
    if (!previewRef.current) {
      setError('Preview element not found');
      return;
    }

    setIsGenerating(true);
    setError(null);

    const element = previewRef.current;

    // Store original transform
    const originalTransform = element.style.transform;

    try {
      // Wait for fonts to be ready
      await document.fonts.ready;

      // Temporarily remove the scale transform for accurate capture
      element.style.transform = 'none';

      // Force a reflow to ensure the transform is applied
      element.offsetHeight;

      // Capture with html2canvas at 130% dimensions (1.3x scale)
      const capturedCanvas = await html2canvas(element, {
        width: THUMBNAIL_WIDTH,
        height: THUMBNAIL_HEIGHT,
        scale: 1.3, // 1.3x for 30% larger resolution (1560x878)
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: false,
        x: 0,
        y: 0,
        scrollX: 0,
        scrollY: 0,
        imageTimeout: 0,
        onclone: (clonedDoc) => {
          // Ensure the cloned element maintains proper rendering
          const clonedElement = clonedDoc.body.querySelector('[data-thumbnail-export]');
          if (clonedElement) {
            (clonedElement as HTMLElement).style.transform = 'none';
          }
        }
      });

      // Restore original transform
      element.style.transform = originalTransform;

      // Create final canvas at 130% dimensions (1560x878)
      const outputWidth = Math.round(THUMBNAIL_WIDTH * 1.3);
      const outputHeight = Math.round(THUMBNAIL_HEIGHT * 1.3);

      const finalCanvas = document.createElement('canvas');
      finalCanvas.width = outputWidth;
      finalCanvas.height = outputHeight;

      const ctx = finalCanvas.getContext('2d');
      if (!ctx) {
        throw new Error('Could not get canvas context');
      }

      // Draw and clip to exact dimensions
      ctx.drawImage(
        capturedCanvas,
        0, 0, outputWidth, outputHeight,
        0, 0, outputWidth, outputHeight
      );

      const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
      const quality = format === 'jpg' ? 0.95 : undefined;

      const dataUrl = finalCanvas.toDataURL(mimeType, quality);

      // Create download link
      const link = document.createElement('a');
      link.download = `${filename}.${format}`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      // Restore original transform in case of error
      element.style.transform = originalTransform;
      setError(err instanceof Error ? err.message : 'Failed to generate image');
      console.error('Image generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  }, [previewRef]);

  return {
    generateAndDownload,
    isGenerating,
    error,
  };
}
