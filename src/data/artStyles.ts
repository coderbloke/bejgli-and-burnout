import type { LocalizedText } from '../i18n/types';

export type ArtStyleId = 'storybook' | 'diorama' | 'folk' | 'stained_glass';

export interface ArtStyleDef {
  id: ArtStyleId;
  code: 'A' | 'C' | 'G' | 'H';
  label: LocalizedText;
  tagline: LocalizedText;
  swatches: [string, string, string];
  inkColor: string;
  outlineWidth: number;
  padKind: 'stone' | 'wood_slice' | 'folk_disc' | 'gold_medallion';
  shadowTint: string;
  borderFrameColor: string;
  roadRimHighlight: string;
  spriteScale: number;
}

export const ART_STYLE_STORAGE_KEY = 'bejgli_art_style';

export const ART_STYLES: ArtStyleDef[] = [
  {
    id: 'storybook',
    code: 'A',
    label: { en: 'Watercolor Storybook', hu: 'Mesekönyv Akvarell' },
    tagline: {
      en: 'Hand-painted gouache warmth, soft ink & amber glow.',
      hu: 'Kézzel festett mesekönyv-hangulat, lágy vonalak.',
    },
    swatches: ['#fdf6e9', '#9b2c3b', '#2d6a4f'],
    inkColor: '#4f3a2e',
    outlineWidth: 1.9,
    padKind: 'stone',
    shadowTint: 'rgba(32, 26, 40, 0.24)',
    borderFrameColor: 'rgba(92, 64, 51, 0.22)',
    roadRimHighlight: 'rgba(255, 244, 220, 0.55)',
    spriteScale: 1.0,
  },
  {
    id: 'diorama',
    code: 'C',
    label: { en: 'Clay & Felt Diorama', hu: 'Gyurma és Nemez' },
    tagline: {
      en: 'Tactile miniature village, wood-slice pads & fuzzy warmth.',
      hu: 'Kézzel formált miniatűr falu és farönk talpak.',
    },
    swatches: ['#f5ece0', '#c05621', '#5f4632'],
    inkColor: '#3f2e22',
    outlineWidth: 1.4,
    padKind: 'wood_slice',
    shadowTint: 'rgba(22, 16, 12, 0.34)',
    borderFrameColor: 'rgba(116, 78, 44, 0.32)',
    roadRimHighlight: 'rgba(255, 248, 232, 0.45)',
    spriteScale: 1.02,
  },
  {
    id: 'folk',
    code: 'G',
    label: { en: 'Hungarian Folk Print', hu: 'Magyar Népmese' },
    tagline: {
      en: '1960s screenprint grain, tulip accents & bold vermilion.',
      hu: 'Retro szitanyomat, tulipános motívumok, meleg színek.',
    },
    swatches: ['#fcf4e3', '#c83e2b', '#1b5e63'],
    inkColor: '#2d2520',
    outlineWidth: 2.3,
    padKind: 'folk_disc',
    shadowTint: 'rgba(27, 48, 52, 0.22)',
    borderFrameColor: '#c83e2b',
    roadRimHighlight: '#f3d48c',
    spriteScale: 1.0,
  },
  {
    id: 'stained_glass',
    code: 'H',
    label: { en: 'Stained Glass & Gold', hu: 'Ólomüveg és Arany' },
    tagline: {
      en: 'Luminous jewel glass panels & gleaming metallic gold trim.',
      hu: 'Ragyogó ékszerszínek és csillogó arany ólomüveg keret.',
    },
    swatches: ['#102145', '#d9a426', '#9e1c36'],
    inkColor: '#1a1a22',
    outlineWidth: 2.6,
    padKind: 'gold_medallion',
    shadowTint: 'rgba(6, 10, 26, 0.42)',
    borderFrameColor: '#e6b43a',
    roadRimHighlight: 'rgba(255, 219, 112, 0.65)',
    spriteScale: 1.03,
  },
];

let activeStyleId: ArtStyleId = 'storybook';

export function getArtStyleDef(id: string | null | undefined): ArtStyleDef {
  return ART_STYLES.find((s) => s.id === id) ?? ART_STYLES[0];
}

export function loadInitialArtStyle(): ArtStyleId {
  try {
    const saved = window.localStorage.getItem(ART_STYLE_STORAGE_KEY);
    if (saved && ART_STYLES.some((s) => s.id === saved)) {
      return saved as ArtStyleId;
    }
  } catch {
    // ignore storage errors
  }
  return 'storybook';
}

export function applyArtStyle(id: ArtStyleId): ArtStyleDef {
  const def = getArtStyleDef(id);
  activeStyleId = def.id;
  try {
    window.localStorage.setItem(ART_STYLE_STORAGE_KEY, def.id);
  } catch {
    // ignore storage errors
  }
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.artStyle = def.id;
  }
  return def;
}

export function getActiveArtStyle(): ArtStyleDef {
  return getArtStyleDef(activeStyleId);
}
