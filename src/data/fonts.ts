import type { LocalizedText } from '../i18n/types';

export type FontPresetId =
  | 'baloo'
  | 'dynapuff'
  | 'grandstander'
  | 'fraunces'
  | 'balsamiq'
  | 'shantell';

export interface FontPreset {
  id: FontPresetId;
  name: string;
  vibe: LocalizedText;
  displayFamily: string;
  bodyFamily: string;
  displayFallback: string;
  bodyFallback: string;
}

export const FONT_STORAGE_KEY = 'bejgli_font_preset';

export const FONT_PRESETS: FontPreset[] = [
  {
    id: 'baloo',
    name: 'Baloo 2 + Nunito',
    vibe: { en: 'Cozy Rounded Cartoon', hu: 'Kerekded Mesekönyv' },
    displayFamily: 'Baloo 2',
    bodyFamily: 'Nunito',
    displayFallback: "'Nunito', sans-serif",
    bodyFallback: '-apple-system, BlinkMacSystemFont, sans-serif',
  },
  {
    id: 'dynapuff',
    name: 'DynaPuff + Nunito',
    vibe: { en: 'Bouncy Holiday Comic', hu: 'Pattogó Képregény' },
    displayFamily: 'DynaPuff',
    bodyFamily: 'Nunito',
    displayFallback: "'Nunito', sans-serif",
    bodyFallback: '-apple-system, BlinkMacSystemFont, sans-serif',
  },
  {
    id: 'grandstander',
    name: 'Grandstander + Quicksand',
    vibe: { en: 'Advent Market Poster', hu: 'Adventi Plakát' },
    displayFamily: 'Grandstander',
    bodyFamily: 'Quicksand',
    displayFallback: "'Quicksand', sans-serif",
    bodyFallback: '-apple-system, BlinkMacSystemFont, sans-serif',
  },
  {
    id: 'fraunces',
    name: 'Fraunces + Nunito',
    vibe: { en: 'Warm Storybook Serif', hu: 'Mesekönyv Serif' },
    displayFamily: 'Fraunces',
    bodyFamily: 'Nunito',
    displayFallback: 'Georgia, serif',
    bodyFallback: '-apple-system, BlinkMacSystemFont, sans-serif',
  },
  {
    id: 'balsamiq',
    name: 'Balsamiq Sans + Rubik',
    vibe: { en: 'Comic Book Hand-Lettered', hu: 'Képregény Betűk' },
    displayFamily: 'Balsamiq Sans',
    bodyFamily: 'Rubik',
    displayFallback: "'Rubik', sans-serif",
    bodyFallback: '-apple-system, BlinkMacSystemFont, sans-serif',
  },
  {
    id: 'shantell',
    name: 'Shantell Sans + Plus Jakarta',
    vibe: { en: 'Cozy Sketchbook Marker', hu: 'Rajzfüzet Filc' },
    displayFamily: 'Shantell Sans',
    bodyFamily: 'Plus Jakarta Sans',
    displayFallback: "'Plus Jakarta Sans', sans-serif",
    bodyFallback: '-apple-system, BlinkMacSystemFont, sans-serif',
  },
];

let activePreset: FontPreset = FONT_PRESETS[0];

export function getFontPresetById(id: string | null | undefined): FontPreset {
  return FONT_PRESETS.find((p) => p.id === id) ?? FONT_PRESETS[0];
}

export function loadInitialFontPreset(): FontPresetId {
  try {
    const saved = window.localStorage.getItem(FONT_STORAGE_KEY);
    if (saved && FONT_PRESETS.some((p) => p.id === saved)) {
      return saved as FontPresetId;
    }
  } catch {
    // ignore storage errors
  }
  return 'baloo';
}

export function applyFontPreset(id: FontPresetId): FontPreset {
  const preset = getFontPresetById(id);
  activePreset = preset;
  try {
    window.localStorage.setItem(FONT_STORAGE_KEY, preset.id);
  } catch {
    // ignore storage errors
  }
  if (typeof document !== 'undefined') {
    document.documentElement.style.setProperty(
      '--font-display',
      `'${preset.displayFamily}', ${preset.displayFallback}`,
    );
    document.documentElement.style.setProperty(
      '--font-body',
      `'${preset.bodyFamily}', ${preset.bodyFallback}`,
    );
  }
  return preset;
}

export function getActiveFontPreset(): FontPreset {
  return activePreset;
}
