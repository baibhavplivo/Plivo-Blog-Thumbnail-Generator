'use client';

import { forwardRef, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Template } from '@/types';
import { THUMBNAIL_WIDTH, THUMBNAIL_HEIGHT } from '@/lib/constants';

interface ThumbnailPreviewProps {
  template: Template;
  headline: string;
  subtitle: string;
  showLogo: boolean;
}

export const ThumbnailPreview = forwardRef<HTMLDivElement, ThumbnailPreviewProps>(
  ({ template, headline, subtitle, showLogo }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);

    useEffect(() => {
      const updateScale = () => {
        if (containerRef.current) {
          const containerWidth = containerRef.current.offsetWidth;
          setScale(containerWidth / THUMBNAIL_WIDTH);
        }
      };

      updateScale();
      window.addEventListener('resize', updateScale);
      return () => window.removeEventListener('resize', updateScale);
    }, []);

    const logoSrc = template.logoVariant === 'white'
      ? '/plivo-logo-white.svg'
      : '/plivo-logo-dark.svg';

    return (
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-gray-700">Preview</h3>
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden rounded-lg shadow-lg"
          style={{ aspectRatio: '16 / 9' }}
        >
          {/* This is the exportable thumbnail - with clip-path for hard clipping */}
          <div
            ref={ref}
            className="absolute top-0 left-0"
            style={{
              background: template.background,
              width: THUMBNAIL_WIDTH,
              height: THUMBNAIL_HEIGHT,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              clipPath: `inset(0 0 0 0)`,
              overflow: 'hidden',
            }}
          >
            {/* Inner content wrapper with overflow hidden */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
              }}
            >
              {/* Perspective Grid - fades out at CENTER */}
              <div
                className="absolute pointer-events-none"
                style={{
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '50%',
                }}
              >
                {/* Grid SVG - Fades at center */}
                <svg
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                  }}
                  viewBox="0 0 1200 338"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id={`gridFade-${template.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="white" stopOpacity="0" />
                      <stop offset="30%" stopColor="white" stopOpacity="0.3" />
                      <stop offset="60%" stopColor="white" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="white" stopOpacity="1" />
                    </linearGradient>
                    <mask id={`gridMask-${template.id}`}>
                      <rect x="0" y="0" width="1200" height="338" fill={`url(#gridFade-${template.id})`} />
                    </mask>
                  </defs>

                  <g mask={`url(#gridMask-${template.id})`}>
                    {/* Horizontal lines - reduced opacity by 30% */}
                    <line x1="0" y1="338" x2="1200" y2="338" stroke="white" strokeWidth="2" strokeOpacity="0.42" />
                    <line x1="0" y1="300" x2="1200" y2="300" stroke="white" strokeWidth="1.5" strokeOpacity="0.35" />
                    <line x1="0" y1="255" x2="1200" y2="255" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                    <line x1="0" y1="205" x2="1200" y2="205" stroke="white" strokeWidth="1.5" strokeOpacity="0.28" />
                    <line x1="0" y1="150" x2="1200" y2="150" stroke="white" strokeWidth="1" strokeOpacity="0.245" />
                    <line x1="0" y1="90" x2="1200" y2="90" stroke="white" strokeWidth="1" strokeOpacity="0.175" />
                    <line x1="0" y1="30" x2="1200" y2="30" stroke="white" strokeWidth="1" strokeOpacity="0.105" />

                    {/* Vertical lines converging to vanishing point at center - reduced opacity by 30% */}
                    <line x1="600" y1="0" x2="-200" y2="338" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                    <line x1="600" y1="0" x2="0" y2="338" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                    <line x1="600" y1="0" x2="150" y2="338" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                    <line x1="600" y1="0" x2="300" y2="338" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                    <line x1="600" y1="0" x2="450" y2="338" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                    <line x1="600" y1="0" x2="525" y2="338" stroke="white" strokeWidth="1" strokeOpacity="0.28" />
                    <line x1="600" y1="0" x2="600" y2="338" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                    <line x1="600" y1="0" x2="675" y2="338" stroke="white" strokeWidth="1" strokeOpacity="0.28" />
                    <line x1="600" y1="0" x2="750" y2="338" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                    <line x1="600" y1="0" x2="900" y2="338" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                    <line x1="600" y1="0" x2="1050" y2="338" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                    <line x1="600" y1="0" x2="1200" y2="338" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                    <line x1="600" y1="0" x2="1400" y2="338" stroke="white" strokeWidth="1.5" strokeOpacity="0.315" />
                  </g>
                </svg>
              </div>

              {/* Geometric decorations on the right */}
              <div
                className="absolute pointer-events-none"
                style={{
                  right: 0,
                  top: 0,
                  bottom: 0,
                  width: '50%',
                  overflow: 'hidden',
                }}
              >
                {/* Voice Phone Blob - Large */}
                <div
                  className="absolute rounded-full flex items-center justify-center"
                  style={{
                    width: '180px',
                    height: '180px',
                    right: '30px',
                    bottom: '40px',
                    background: `radial-gradient(circle at 30% 30%, ${template.blobColor1?.replace(/[\d.]+\)$/, '1)') || 'rgba(255,150,120,1)'}, ${template.blobColor2?.replace(/[\d.]+\)$/, '1)') || 'rgba(180,100,140,1)'})`,
                  }}
                >
                  {/* Phone Icon - 78% opacity */}
                  <svg width="70" height="70" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.78 }}>
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </div>

                {/* WhatsApp Blob - Medium */}
                <div
                  className="absolute rounded-full flex items-center justify-center"
                  style={{
                    width: '140px',
                    height: '140px',
                    right: '200px',
                    bottom: '160px',
                    background: `radial-gradient(circle at 30% 30%, ${template.blobColor1?.replace(/[\d.]+\)$/, '1)') || 'rgba(255,150,120,1)'}, ${template.blobColor2?.replace(/[\d.]+\)$/, '1)') || 'rgba(180,100,140,1)'})`,
                  }}
                >
                  {/* WhatsApp Icon - 78% opacity */}
                  <svg width="55" height="55" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.78 }}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" fill="white"/>
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.96 9.96 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.658 0-3.204-.502-4.493-1.362l-.322-.191-2.87.852.852-2.87-.191-.322A7.963 7.963 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" fill="white"/>
                  </svg>
                </div>

                {/* SMS Blob - Small - Mid level */}
                <div
                  className="absolute rounded-full flex items-center justify-center"
                  style={{
                    width: '100px',
                    height: '100px',
                    right: '30px',
                    top: '50%',
                    transform: 'translateY(-80%)',
                    background: `radial-gradient(circle at 30% 30%, ${template.blobColor1?.replace(/[\d.]+\)$/, '1)') || 'rgba(255,150,120,1)'}, ${template.blobColor2?.replace(/[\d.]+\)$/, '1)') || 'rgba(180,100,140,1)'})`,
                  }}
                >
                  {/* SMS/Message Icon - 78% opacity */}
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.78 }}>
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    <path d="M8 9h8M8 13h4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>

                {/* Chat Blob - Extra Small - Mid level */}
                <div
                  className="absolute rounded-full flex items-center justify-center"
                  style={{
                    width: '75px',
                    height: '75px',
                    right: '320px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: `radial-gradient(circle at 30% 30%, ${template.blobColor1?.replace(/[\d.]+\)$/, '1)') || 'rgba(255,150,120,1)'}, ${template.blobColor2?.replace(/[\d.]+\)$/, '1)') || 'rgba(180,100,140,1)'})`,
                  }}
                >
                  {/* Chat Bubbles Icon - 78% opacity */}
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.78 }}>
                    <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                </div>

                {/* AI Sparkle Blob - Small */}
                <div
                  className="absolute rounded-full flex items-center justify-center"
                  style={{
                    width: '90px',
                    height: '90px',
                    right: '140px',
                    top: '60px',
                    background: `radial-gradient(circle at 30% 30%, ${template.blobColor1?.replace(/[\d.]+\)$/, '1)') || 'rgba(255,150,120,1)'}, ${template.blobColor2?.replace(/[\d.]+\)$/, '1)') || 'rgba(180,100,140,1)'})`,
                  }}
                >
                  {/* AI Sparkle Icon - 4-pointed stars - 78% opacity */}
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.78 }}>
                    {/* Large 4-pointed star */}
                    <path d="M14 2C14 2 14 8.5 14 9C14.5 9 21 9 21 9C21 9 14.5 9 14 9C14 9.5 14 16 14 16C14 16 14 9.5 14 9C13.5 9 7 9 7 9C7 9 13.5 9 14 9C14 8.5 14 2 14 2Z" fill="white"/>
                    <path d="M14 2V9H21M14 9H7M14 9V16M14 9V2" stroke="white" strokeWidth="0"/>
                    <ellipse cx="14" cy="9" rx="7" ry="1.2" fill="white"/>
                    <ellipse cx="14" cy="9" rx="1.2" ry="7" fill="white"/>
                    {/* Small 4-pointed star */}
                    <ellipse cx="6" cy="17" rx="4" ry="0.8" fill="white"/>
                    <ellipse cx="6" cy="17" rx="0.8" ry="4" fill="white"/>
                  </svg>
                </div>

                {/* Extra decorative blob - Tiny */}
                <div
                  className="absolute rounded-full"
                  style={{
                    width: '45px',
                    height: '45px',
                    right: '260px',
                    top: '80px',
                    background: `radial-gradient(circle at 30% 30%, ${template.blobColor1?.replace(/[\d.]+\)$/, '1)') || 'rgba(255,150,120,1)'}, ${template.blobColor2?.replace(/[\d.]+\)$/, '1)') || 'rgba(180,100,140,1)'})`,
                  }}
                />

                {/* Extra decorative blob - Tiny 2 */}
                <div
                  className="absolute rounded-full"
                  style={{
                    width: '35px',
                    height: '35px',
                    right: '180px',
                    bottom: '100px',
                    background: `radial-gradient(circle at 30% 30%, ${template.blobColor1?.replace(/[\d.]+\)$/, '1)') || 'rgba(255,150,120,1)'}, ${template.blobColor2?.replace(/[\d.]+\)$/, '1)') || 'rgba(180,100,140,1)'})`,
                  }}
                />
              </div>

              {/* Logo at top-left */}
              {showLogo && (
                <div className="absolute" style={{ top: '48px', left: '64px' }}>
                  <Image
                    src={logoSrc}
                    alt="Plivo"
                    width={100}
                    height={36}
                    style={{ height: '36px', width: 'auto' }}
                    priority
                  />
                </div>
              )}

              {/* Text content - left aligned */}
              <div
                className="absolute flex flex-col justify-center"
                style={{
                  left: '64px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  maxWidth: '55%',
                  paddingTop: '20px',
                }}
              >
                {/* Subtitle (smaller, above headline) - INCREASED 40% from 26px to 36px */}
                <p
                  style={{
                    color: template.subtitleColor,
                    fontSize: '36px',
                    fontFamily: 'var(--font-inter), sans-serif',
                    marginBottom: '20px',
                    fontWeight: 400,
                  }}
                >
                  {subtitle || 'Your subtitle goes here'}
                </p>

                {/* Headline (larger, bold) - INCREASED 40% from 52px to 73px */}
                <h1
                  style={{
                    color: template.textColor,
                    fontSize: '73px',
                    fontFamily: 'var(--font-sora), sans-serif',
                    fontWeight: 600,
                    lineHeight: 1.15,
                  }}
                >
                  {headline || 'Your Headline Here'}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

ThumbnailPreview.displayName = 'ThumbnailPreview';
