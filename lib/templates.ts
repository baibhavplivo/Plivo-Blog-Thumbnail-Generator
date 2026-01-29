import { Template } from '@/types';

export const templates: Template[] = [
  {
    id: 'blue-orange',
    name: 'Blue to Orange',
    description: 'Vibrant blue to orange gradient',
    background: 'linear-gradient(135deg, #2D3BE0 0%, #6B4BA8 40%, #D97B5A 80%, #F5A66D 100%)',
    textColor: '#FFFFFF',
    subtitleColor: 'rgba(255, 255, 255, 0.85)',
    logoVariant: 'white',
    blobColor1: 'rgba(220, 140, 120, 0.9)',
    blobColor2: 'rgba(160, 100, 140, 0.7)',
    lineColor: 'rgba(255, 255, 255, 0.15)',
  },
  {
    id: 'blue-purple',
    name: 'Blue to Purple',
    description: 'Primary Plivo gradient',
    background: 'linear-gradient(135deg, #323dfe 0%, #7B3FE4 60%, #cd3ef9 100%)',
    textColor: '#FFFFFF',
    subtitleColor: 'rgba(255, 255, 255, 0.85)',
    logoVariant: 'white',
    blobColor1: 'rgba(180, 120, 255, 0.8)',
    blobColor2: 'rgba(100, 80, 200, 0.6)',
    lineColor: 'rgba(255, 255, 255, 0.12)',
  },
];

export const getTemplateById = (id: string): Template => {
  return templates.find(t => t.id === id) || templates[0];
};
