export interface Template {
  id: string;
  name: string;
  description: string;
  background: string;
  textColor: string;
  subtitleColor: string;
  logoVariant: 'white' | 'dark';
  blobColor1?: string;
  blobColor2?: string;
  lineColor?: string;
}

export interface ThumbnailState {
  templateId: string;
  headline: string;
  subtitle: string;
  showLogo: boolean;
  downloadFormat: DownloadFormat;
}

export type DownloadFormat = 'png' | 'jpg';
