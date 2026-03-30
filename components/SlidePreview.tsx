
import React from 'react';
import { Slide, Logo, SocialMedia, Theme } from '../types';

interface SlidePreviewProps {
  slide: Slide;
  logos: Logo[];
  socials: SocialMedia;
  customCss?: string;
  customLogoUrl?: string;
  theme: Theme;
}

const SlidePreview: React.FC<SlidePreviewProps> = ({ slide, logos, socials, customCss, customLogoUrl, theme }) => {
  return (
    <div 
      className="poster-root preview-container relative flex flex-col p-10 select-none shadow-2xl"
      style={{ backgroundColor: theme.background, color: theme.text }}
    >
      {/* High-End Decorative Backgrounds */}
      <div 
        className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-[100px] opacity-20 pointer-events-none"
        style={{ backgroundColor: theme.secondary }}
      />
      <div 
        className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full blur-[100px] opacity-10 pointer-events-none"
        style={{ backgroundColor: theme.primary }}
      />
      
      {/* Dynamic Style Injection */}
      {customCss && <style dangerouslySetInnerHTML={{ __html: customCss }} />}

      {/* Institutional Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none bg-pattern-dots" 
        style={{ backgroundImage: `radial-gradient(${theme.primary} 1px, transparent 1px)` }}
      />
      
      {/* Header Logos Section */}
      <div className="flex justify-between items-center mb-16 z-10">
        <div className="flex-1">
          {/* Custom Logo (Right side in Arabic context usually) */}
          {customLogoUrl && (
            <div className="animate-fadeIn">
              <img 
                src={customLogoUrl} 
                alt="Logo" 
                className="h-14 w-auto max-w-[140px] object-contain drop-shadow-sm"
              />
            </div>
          )}
        </div>
        
        {/* Decorative corner accent */}
        <div className="w-12 h-1 overflow-hidden flex gap-1">
           <div className="flex-1 h-full rounded-full" style={{ backgroundColor: theme.primary }} />
           <div className="w-2 h-full rounded-full opacity-30" style={{ backgroundColor: theme.secondary }} />
        </div>
      </div>

      {/* Main Title Block */}
      <div className="text-center mb-16 z-10">
        <div 
          className="inline-block px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 border"
          style={{ borderColor: `${theme.primary}40`, color: theme.primary, backgroundColor: `${theme.primary}0D` }}
        >
          ورشة عمل معتمدة
        </div>
        <h1 
          className="poster-headline text-[38px] font-[900] mb-4 leading-tight"
          style={{ color: theme.primary }}
        >
          {slide.mainTitle}
        </h1>
        <p className="poster-subheadline text-[16px] font-[400] leading-relaxed px-12 opacity-80 max-w-[90%] mx-auto">
          {slide.subTitle}
        </p>
      </div>

      {/* Highlight Text Section - Glassmorphism style */}
      <div className="text-center mb-16 px-0 z-10">
        <div 
          className="poster-highlight relative p-6 rounded-2xl border-2 overflow-hidden shadow-xl"
          style={{ 
            color: theme.primary, 
            backgroundColor: `${theme.background}ee`, 
            borderColor: theme.primary,
            boxShadow: `0 15px 35px -10px ${theme.primary}25`
          }}
        >
          {/* Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 w-full" style={{ backgroundColor: theme.primary }} />
          <h2 className="text-[24px] font-[800] leading-snug">
            {slide.highlightText}
          </h2>
        </div>
      </div>

      {/* Details Row with Icons */}
      <div 
        className="poster-details flex justify-around items-center mb-auto relative z-10 py-6 px-4 rounded-2xl border backdrop-blur-md"
        style={{ 
          borderColor: `${theme.text}15`,
          backgroundColor: `${theme.text}08`
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="p-2 rounded-lg" style={{ backgroundColor: `${theme.primary}15`, color: theme.primary }}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          </div>
          <span className="font-black text-[15px]">{slide.details.location}</span>
          <span className="text-[10px] uppercase font-bold tracking-wider opacity-40">المكان</span>
        </div>

        <div className="w-px h-12" style={{ backgroundColor: `${theme.text}15` }} />

        <div className="flex flex-col items-center gap-2">
          <div className="p-2 rounded-lg" style={{ backgroundColor: `${theme.primary}15`, color: theme.primary }}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
          </div>
          <span className="font-black text-[15px]">{slide.details.date}</span>
          <span className="text-[10px] uppercase font-bold tracking-wider opacity-40">التاريخ</span>
        </div>

        <div className="w-px h-12" style={{ backgroundColor: `${theme.text}15` }} />

        <div className="flex flex-col items-center gap-2">
          <div className="p-2 rounded-lg" style={{ backgroundColor: `${theme.primary}15`, color: theme.primary }}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <span className="font-black text-[15px]">{slide.details.timeStart}</span>
          <span className="text-[10px] uppercase font-bold tracking-wider opacity-40">التوقيت</span>
        </div>
      </div>

      {/* Registration Badge - Improved style */}
      <div 
        className="poster-qr-section relative mt-16 h-24 rounded-2xl flex items-center justify-between p-4 px-6 shadow-2xl z-20"
        style={{ backgroundColor: theme.primary, color: 'white' }}
      >
        <div className="flex flex-col">
          <span className="text-[18px] font-black leading-tight">سجل حضورك الآن</span>
          <span className="text-[11px] opacity-70 font-medium">امسح الرمز للتسجيل المباشر</span>
        </div>
        
        <div className="relative group">
          <div className="absolute inset-0 bg-white blur-md opacity-20 group-hover:opacity-40 transition-opacity"></div>
          <div className="relative bg-white p-1.5 rounded-xl shadow-lg">
            <img 
              src={slide.qrUrl} 
              alt="QR" 
              className="w-14 h-14 object-contain rounded-sm"
            />
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div 
        className="poster-footer mt-10 pt-6 border-t flex justify-between items-center w-full" 
        style={{ borderColor: `${theme.text}15`, color: theme.text }}
      >
        <span className="text-[12px] font-black tracking-tight uppercase">منصة المستثمر الاقتصادية</span>
        <div className="flex items-center gap-4">
          <span className="text-[11px] font-mono font-bold">al-inverstor.com</span>
        </div>
      </div>
    </div>
  );
};

export default SlidePreview;
