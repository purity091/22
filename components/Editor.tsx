
import React, { useRef } from 'react';
import { Slide, Logo, SocialMedia, EditorTab, Theme } from '../types';
import { THEMES, CSS_SNIPPETS } from '../constants';

interface EditorProps {
  currentSlide: Slide;
  updateSlide: (updated: Partial<Slide>) => void;
  logos: Logo[];
  toggleLogo: (id: string) => void;
  socials: SocialMedia;
  updateSocials: (updated: Partial<SocialMedia>) => void;
  addSlide: () => void;
  deleteSlide: () => void;
  totalSlides: number;
  currentIndex: number;
  activeTab: EditorTab;
  setActiveTab: (tab: EditorTab) => void;
  customCss: string;
  setCustomCss: (css: string) => void;
  customLogoUrl?: string;
  onCustomLogoUpload: (url: string | undefined) => void;
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
  onCustomColorChange: (key: keyof Theme, value: string) => void;
}

const Editor: React.FC<EditorProps> = ({ 
  currentSlide, 
  updateSlide, 
  logos, 
  toggleLogo,
  socials,
  updateSocials,
  addSlide,
  deleteSlide,
  totalSlides,
  currentIndex,
  activeTab,
  setActiveTab,
  customCss,
  setCustomCss,
  customLogoUrl,
  onCustomLogoUpload,
  currentTheme,
  onThemeChange,
  onCustomColorChange
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddSnippet = (snippet: string) => {
    setCustomCss(customCss + "\n\n" + snippet);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onCustomLogoUpload(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'texts':
        return (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">العنوان الرئيسي (36px)</label>
              <input 
                type="text" 
                value={currentSlide.mainTitle}
                onChange={(e) => updateSlide({ mainTitle: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">نص المقدمة (18px)</label>
              <textarea 
                rows={3}
                value={currentSlide.subTitle}
                onChange={(e) => updateSlide({ subTitle: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none resize-none transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">النص المميز (العريض)</label>
              <textarea 
                rows={3}
                value={currentSlide.highlightText}
                onChange={(e) => updateSlide({ highlightText: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 text-emerald-400 font-bold rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
            </div>
            {currentSlide.type === 'intro' && (
              <div className="grid grid-cols-2 gap-3 bg-gray-900/50 p-4 rounded-xl border border-gray-800 shadow-inner">
                <input 
                  placeholder="المكان"
                  value={currentSlide.details.location}
                  onChange={(e) => updateSlide({ details: { ...currentSlide.details, location: e.target.value } })}
                  className="bg-gray-800 border border-gray-700 text-white rounded-lg p-2 text-sm focus:border-emerald-500 outline-none"
                />
                <input 
                  placeholder="التاريخ"
                  value={currentSlide.details.date}
                  onChange={(e) => updateSlide({ details: { ...currentSlide.details, date: e.target.value } })}
                  className="bg-gray-800 border border-gray-700 text-white rounded-lg p-2 text-sm focus:border-emerald-500 outline-none"
                />
                <input 
                  placeholder="وقت البدء"
                  value={currentSlide.details.timeStart}
                  onChange={(e) => updateSlide({ details: { ...currentSlide.details, timeStart: e.target.value } })}
                  className="bg-gray-800 border border-gray-700 text-white rounded-lg p-2 text-sm focus:border-emerald-500 outline-none"
                />
                <input 
                  placeholder="وقت الانتهاء"
                  value={currentSlide.details.timeEnd}
                  onChange={(e) => updateSlide({ details: { ...currentSlide.details, timeEnd: e.target.value } })}
                  className="bg-gray-800 border border-gray-700 text-white rounded-lg p-2 text-sm focus:border-emerald-500 outline-none"
                />
              </div>
            )}
          </div>
        );

      case 'design':
        return (
          <div className="space-y-8 animate-fadeIn">
            {/* Ready-made Themes */}
            <section>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-4">الثيمات الجاهزة</label>
              <div className="grid grid-cols-2 gap-3">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => onThemeChange(t)}
                    className={`relative p-3 rounded-2xl border-2 transition-all group overflow-hidden ${currentTheme.id === t.id ? 'border-emerald-500 bg-emerald-500/5' : 'border-gray-800 bg-gray-800/40 hover:border-gray-700'}`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex gap-1">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.primary }} />
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.secondary }} />
                      </div>
                      <span className={`text-[10px] font-bold ${currentTheme.id === t.id ? 'text-emerald-400' : 'text-gray-400'}`}>{t.name}</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-700 rounded-full overflow-hidden flex">
                       <div className="h-full" style={{ width: '40%', backgroundColor: t.primary }} />
                       <div className="h-full" style={{ width: '20%', backgroundColor: t.secondary }} />
                       <div className="h-full opacity-30" style={{ width: '40%', backgroundColor: t.background }} />
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Custom Colors Pickers */}
            <section>
              <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-4">تخصيص الألوان</label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'الأساسي', key: 'primary' },
                  { label: 'الثانوي', key: 'secondary' },
                  { label: 'الخلفية', key: 'background' },
                  { label: 'النصوص', key: 'text' }
                ].map((item) => (
                  <div key={item.key} className="flex flex-col gap-2">
                    <span className="text-[10px] text-gray-500 pr-1">{item.label}</span>
                    <div className="flex items-center gap-2 bg-gray-800 p-2 rounded-xl border border-gray-700">
                       <input 
                         type="color" 
                         value={currentTheme[item.key as keyof Theme]} 
                         onChange={(e) => onCustomColorChange(item.key as keyof Theme, e.target.value)}
                         className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-none"
                       />
                       <span className="text-[10px] font-mono text-gray-400 uppercase">{currentTheme[item.key as keyof Theme]}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Logos and Socials */}
            <section className="space-y-6 pt-4 border-t border-gray-800">
              <div>
                {logos.length > 0 && (
                  <>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-3">شعارات الهيئات المشاركة</label>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {logos.map(logo => (
                        <button
                          key={logo.id}
                          onClick={() => toggleLogo(logo.id)}
                          className={`p-3 border-2 rounded-2xl flex items-center justify-center transition-all duration-300 ${logo.active ? 'border-emerald-500 bg-emerald-500/10 scale-100 shadow-lg' : 'border-gray-800 grayscale opacity-20 hover:opacity-40 scale-95'}`}
                        >
                          <img src={logo.url} alt={logo.name} className="h-10 object-contain" />
                        </button>
                      ))}
                    </div>
                  </>
                )}
                
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-3">شعار مخصص (يظهر أعلى اليسار)</label>
                <div className="flex flex-col gap-3">
                  <input type="file" ref={fileInputRef} onChange={onFileChange} accept="image/*" className="hidden" />
                  <div className="flex gap-2">
                    <button 
                      onClick={() => fileInputRef.current?.click()} 
                      className="flex-1 bg-emerald-600/10 hover:bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 rounded-xl py-3 px-4 text-xs font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                      {customLogoUrl ? 'تغيير الشعار المخصص' : 'رفع شعار خاص'}
                    </button>
                    {customLogoUrl && (
                      <button onClick={() => onCustomLogoUpload(undefined)} className="bg-red-900/20 text-red-400 border border-red-900/30 rounded-xl px-4 py-3 hover:bg-red-900/40 transition-all">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                      </button>
                    )}
                  </div>
                  {customLogoUrl && (
                    <div className="p-2 border border-gray-700 bg-gray-800/30 rounded-lg flex items-center justify-center">
                      <img src={customLogoUrl} alt="Preview" className="h-10 object-contain" />
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-3">التواصل الاجتماعي</label>
                <div className="space-y-3">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">@</span>
                    <input placeholder="حساب X" value={socials.twitter} onChange={(e) => updateSocials({ twitter: e.target.value })} className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl p-3 pl-8 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                  </div>
                  <input placeholder="الموقع الإلكتروني الرسمي" value={socials.website} onChange={(e) => updateSocials({ website: e.target.value })} className="w-full bg-gray-800 border border-gray-700 text-white rounded-xl p-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
              </div>
            </section>
          </div>
        );

      case 'customize':
        return (
          <div className="space-y-6 animate-fadeIn">
            <section>
              <h3 className="text-emerald-400 font-[900] text-[12px] mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                قوالب التخصيص السريع
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {CSS_SNIPPETS.map(snippet => (
                  <button
                    key={snippet.id}
                    onClick={() => handleAddSnippet(snippet.css)}
                    className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 hover:border-emerald-500 text-gray-200 rounded-xl p-2.5 text-xs transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-emerald-500/10 text-right font-bold"
                  >
                    {snippet.label}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-emerald-400 font-[900] text-[12px]">محرر CSS المتقدم</h3>
                <span className="bg-emerald-500/20 text-emerald-400 text-[9px] px-2 py-0.5 rounded-full border border-emerald-500/30">Live Mode</span>
              </div>
              <div className="relative group shadow-2xl">
                <textarea 
                  rows={12}
                  value={customCss}
                  onChange={(e) => setCustomCss(e.target.value)}
                  placeholder="/* اكتب كود CSS هنا لتغيير الألوان أو الخطوط */"
                  className="w-full bg-[#0d1117] border border-gray-700 text-emerald-400 rounded-xl p-4 text-xs font-mono focus:ring-2 focus:ring-emerald-500 outline-none leading-relaxed resize-none shadow-inner"
                />
              </div>
              <button onClick={() => setCustomCss('')} className="mt-4 w-full bg-gray-800 hover:bg-red-900/20 hover:text-red-400 text-gray-400 py-3 rounded-xl text-xs font-bold transition-all border border-gray-700 hover:border-red-900/40">
                مسح التعديلات وإعادة الضبط
              </button>
            </section>
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 text-center p-8 opacity-40">
            <svg className="w-12 h-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            <p className="text-sm italic">المساعد الذكي قيد التطوير لتحويل أفكارك إلى تصاميم مبهرة فوراً</p>
          </div>
        );
    }
  };

  return (
    <div className="bg-[#111827] h-full flex flex-col overflow-hidden text-gray-300">
      <div className="flex items-center justify-around border-b border-gray-800 p-3 shrink-0 bg-gray-900/50">
        {[
          { id: 'customize', label: 'تخصيص', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
          { id: 'design', label: 'التصميم', icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01' },
          { id: 'texts', label: 'النصوص', icon: 'M4 6h16M4 12h16M4 18h7' },
          { id: 'ai', label: 'الذكاء', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as EditorTab)}
            className={`flex flex-col items-center gap-2 px-5 py-3 rounded-2xl transition-all duration-300 ${activeTab === tab.id ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]' : 'hover:bg-gray-800/50 hover:text-white opacity-40 hover:opacity-100'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={tab.icon} />
            </svg>
            <span className="text-[10px] font-black tracking-tight">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-6 scrollbar-hide bg-gradient-to-b from-[#111827] to-[#0f172a]">
        {renderTabContent()}
      </div>

      <div className="p-5 border-t border-gray-800/80 bg-[#111827]/95 backdrop-blur-xl">
        <div className="flex gap-3">
          <button onClick={addSlide} className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl py-4 text-sm font-black transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 group">
            <svg className="w-4 h-4 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
            إضافة شريحة جديدة
          </button>
          {totalSlides > 1 && (
            <button onClick={deleteSlide} className="px-5 bg-red-900/10 hover:bg-red-900/30 text-red-500/80 rounded-2xl py-4 text-sm font-bold transition-all border border-red-900/20">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Editor;
