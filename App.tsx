
import React, { useState, useCallback } from 'react';
import { Slide, Logo, SocialMedia, AppState, EditorTab, Theme } from './types';
import { INITIAL_SLIDE, DEFAULT_LOGOS, THEMES } from './constants';
import SlidePreview from './components/SlidePreview';
import Editor from './components/Editor';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    slides: [{ ...INITIAL_SLIDE }],
    currentSlideIndex: 0,
    logos: [...DEFAULT_LOGOS],
    socials: {
      twitter: 'EstidamahSA',
      website: 'Estidamah.gov.sa'
    },
    customCss: '',
    activeTab: 'design',
    customLogoUrl: undefined,
    theme: { ...THEMES[5] }
  });

  const [isExporting, setIsExporting] = useState(false);

  const updateSlide = useCallback((updated: Partial<Slide>) => {
    setState(prev => {
      const newSlides = [...prev.slides];
      newSlides[prev.currentSlideIndex] = { ...newSlides[prev.currentSlideIndex], ...updated };
      return { ...prev, slides: newSlides };
    });
  }, []);

  const toggleLogo = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      logos: prev.logos.map(l => l.id === id ? { ...l, active: !l.active } : l)
    }));
  }, []);

  const updateSocials = useCallback((updated: Partial<SocialMedia>) => {
    setState(prev => ({
      ...prev,
      socials: { ...prev.socials, ...updated }
    }));
  }, []);

  const setCustomCss = useCallback((css: string) => {
    setState(prev => ({ ...prev, customCss: css }));
  }, []);

  const setActiveTab = useCallback((tab: EditorTab) => {
    setState(prev => ({ ...prev, activeTab: tab }));
  }, []);

  const handleCustomLogoUpload = useCallback((url: string | undefined) => {
    setState(prev => ({ ...prev, customLogoUrl: url }));
  }, []);

  const handleThemeChange = useCallback((theme: Theme) => {
    setState(prev => ({ ...prev, theme }));
  }, []);

  const handleCustomColorChange = useCallback((key: keyof Theme, value: string) => {
    setState(prev => ({
      ...prev,
      theme: { ...prev.theme, id: 'custom', name: 'مخصص', [key]: value }
    }));
  }, []);

  const addSlide = useCallback(() => {
    setState(prev => {
      const newSlide: Slide = {
        ...INITIAL_SLIDE,
        id: `slide-${Date.now()}`,
        type: 'content'
      };
      return {
        ...prev,
        slides: [...prev.slides, newSlide],
        currentSlideIndex: prev.slides.length
      };
    });
  }, []);

  const deleteSlide = useCallback(() => {
    setState(prev => {
      if (prev.slides.length <= 1) return prev;
      const newSlides = prev.slides.filter((_, i) => i !== prev.currentSlideIndex);
      return {
        ...prev,
        slides: newSlides,
        currentSlideIndex: Math.max(0, prev.currentSlideIndex - 1)
      };
    });
  }, []);

  const downloadImage = async () => {
    const element = document.querySelector('.poster-root') as HTMLElement;
    if (!element || isExporting) return;

    setIsExporting(true);
    
    try {
      // Ensure fonts are loaded before capturing
      await document.fonts.ready;

      // @ts-ignore
      const dataUrl = await htmlToImage.toPng(element, {
        pixelRatio: 3, // High scale for professional quality printing
        backgroundColor: state.theme.background,
        skipFonts: false,
        fontEmbedCSS: '', // Optionally embed custom font CSS if needed
      });

      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `Slide-${state.currentSlideIndex + 1}-${state.theme.name}.png`;
      link.click();
    } catch (err) {
      console.error('Export error:', err);
      alert('حدث خطأ أثناء تصدير الصورة. يرجى التأكد من اتصال الإنترنت والمحاولة مرة أخرى.');
    } finally {
      setIsExporting(false);
    }
  };

  const currentSlide = state.slides[state.currentSlideIndex];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0b0f19]">
      <div className="w-full md:w-[400px] lg:w-[450px] shrink-0 border-l border-gray-800 shadow-2xl">
        <Editor 
          currentSlide={currentSlide}
          updateSlide={updateSlide}
          logos={state.logos}
          toggleLogo={toggleLogo}
          socials={state.socials}
          updateSocials={updateSocials}
          addSlide={addSlide}
          deleteSlide={deleteSlide}
          totalSlides={state.slides.length}
          currentIndex={state.currentSlideIndex}
          activeTab={state.activeTab}
          setActiveTab={setActiveTab}
          customCss={state.customCss}
          setCustomCss={setCustomCss}
          customLogoUrl={state.customLogoUrl}
          onCustomLogoUpload={handleCustomLogoUpload}
          currentTheme={state.theme}
          onThemeChange={handleThemeChange}
          onCustomColorChange={handleCustomColorChange}
        />
      </div>

      <div className="flex-1 flex flex-col items-center justify-start p-4 md:p-10 relative overflow-y-auto bg-slate-900 scrollbar-hide">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-emerald-900 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-blue-900 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse delay-700"></div>

        <div className="mb-6 flex items-center gap-6 z-10">
          <button 
            disabled={state.currentSlideIndex === 0}
            onClick={() => setState(s => ({ ...s, currentSlideIndex: s.currentSlideIndex - 1 }))}
            className="p-3 rounded-full bg-gray-800 border border-gray-700 text-white shadow-md disabled:opacity-30 hover:bg-gray-700 transition-all active:scale-95"
          >
            <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </button>
          
          <div className="flex gap-2">
            {state.slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setState(s => ({ ...s, currentSlideIndex: i }))}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === state.currentSlideIndex ? 'bg-emerald-500 w-8' : 'bg-gray-700'}`}
              />
            ))}
          </div>

          <button 
            disabled={state.currentSlideIndex === state.slides.length - 1}
            onClick={() => setState(s => ({ ...s, currentSlideIndex: s.currentSlideIndex + 1 }))}
            className="p-3 rounded-full bg-gray-800 border border-gray-700 text-white shadow-md disabled:opacity-30 hover:bg-gray-700 transition-all active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>

        <div id="capture-area" className="z-10 transform scale-90 md:scale-100 shadow-2xl rounded-sm overflow-hidden">
          <SlidePreview 
            slide={currentSlide}
            logos={state.logos}
            socials={state.socials}
            customCss={state.customCss}
            customLogoUrl={state.customLogoUrl}
            theme={state.theme}
          />
        </div>

        <button 
          onClick={downloadImage} 
          disabled={isExporting}
          className={`mt-10 px-10 py-4 bg-emerald-600 text-white rounded-full font-bold shadow-xl transition-all transform flex items-center gap-3 z-10 ${isExporting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-emerald-500 hover:-translate-y-1 active:scale-95'}`}
        >
          {isExporting ? (
            <>
              <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              جاري المعالجة...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
              تصدير الصورة النهائية
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default App;
