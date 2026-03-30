
export interface Logo {
  id: string;
  url: string;
  name: string;
  active: boolean;
}

export interface WorkshopDetails {
  location: string;
  date: string;
  timeStart: string;
  timeEnd: string;
}

export interface SocialMedia {
  twitter: string;
  website: string;
}

export interface Slide {
  id: string;
  type: 'intro' | 'details' | 'content' | 'qr';
  mainTitle: string;
  subTitle: string;
  bodyText: string;
  highlightText: string;
  details: WorkshopDetails;
  qrUrl: string;
}

export interface Theme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export type EditorTab = 'ai' | 'texts' | 'design' | 'customize';

export interface AppState {
  slides: Slide[];
  currentSlideIndex: number;
  logos: Logo[];
  socials: SocialMedia;
  customCss: string;
  activeTab: EditorTab;
  customLogoUrl?: string;
  theme: Theme;
}
