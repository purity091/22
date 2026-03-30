
import { Slide, Logo, Theme } from './types';

export const THEMES: Theme[] = [
  {
    id: 'premium-navy',
    name: 'كحلي ملكي',
    primary: '#0f172a',
    secondary: '#38bdf8',
    background: '#f8fafc',
    text: '#0f172a'
  },
  {
    id: 'executive-emerald',
    name: 'أخضر استدامة',
    primary: '#064e3b',
    secondary: '#10b981',
    background: '#f0fdf4',
    text: '#064e3b'
  },
  {
    id: 'royal-gold',
    name: 'ذهبي فاخر',
    primary: '#451a03',
    secondary: '#d97706',
    background: '#fffbeb',
    text: '#451a03'
  },
  {
    id: 'modern-slate',
    name: 'رمادي عصري',
    primary: '#1e293b',
    secondary: '#64748b',
    background: '#f1f5f9',
    text: '#0f172a'
  },
  {
    id: 'deep-maroon',
    name: 'عنابي وقور',
    primary: '#7f1d1d',
    secondary: '#ef4444',
    background: '#fef2f2',
    text: '#450a0a'
  },
  {
    id: 'midnight-glass',
    name: 'زجاج ليلي',
    primary: '#10b981',
    secondary: '#6ee7b7',
    background: '#020617',
    text: '#f8fafc'
  }
];

export const COLORS = {
  primary: '#006837', 
  secondary: '#8dc63f', 
  background: '#F9F9F4', 
  text: '#333333',
  gold: '#b5a46d',
  darkBg: '#111827',
  darkCard: '#1f2937',
  accent: '#10b981'
};

export const CSS_SNIPPETS = [
  { 
    id: 'gold', 
    label: '+ ذهبي ملكي', 
    css: '.poster-headline {\n  background: linear-gradient(135deg, #bf953f, #fcf6ba, #b38728, #fcf6ba, #aa771c);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));\n}' 
  },
  { 
    id: 'heavy', 
    label: '+ خط عريض جداً', 
    css: '.poster-headline {\n  font-weight: 900 !important;\n  letter-spacing: -1px;\n}' 
  },
  { 
    id: 'hollow', 
    label: '+ عنوان مفرغ', 
    css: '.poster-headline {\n  color: transparent !important;\n  -webkit-text-stroke: 1.5px currentColor;\n  font-weight: 900;\n}' 
  },
  { 
    id: 'glass', 
    label: '+ بطاقة زجاجية', 
    css: '.poster-qr-section {\n  background: rgba(255, 255, 255, 0.6) !important;\n  backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.8) !important;\n  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.05);\n}' 
  }
];

export const DEFAULT_LOGOS: Logo[] = [];

export const INITIAL_SLIDE: Slide = {
  id: 'slide-1',
  type: 'intro',
  mainTitle: 'ورشة عمل تخصصية',
  subTitle: 'يسر المركز الوطني لأبحاث وتطوير الزراعة المستدامة "استدامة" دعوتكم لحضور ورشة عمل تهدف إلى تعزيز الوعي حول:',
  highlightText: 'النظم المستدامة لإنتاج المحاصيل البعلية في المملكة العربية السعودية',
  bodyText: '',
  details: {
    location: 'قاعة مركز استدامة',
    date: '14 ديسمبر 2024',
    timeStart: '09:00 ص',
    timeEnd: '01:00 م'
  },
  qrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://estidamah.gov.sa'
};
