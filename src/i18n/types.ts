export type Language = 'en' | 'hu';

export interface LocalizedText {
  en: string;
  hu: string;
}

export type LocalizedComedyLines = {
  sitcom: Record<Language, string[]>;
  spicy: Record<Language, string[]>;
  absurdist: Record<Language, string[]>;
};
