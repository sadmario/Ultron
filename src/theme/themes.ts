export type AnimationIntensity = 'full' | 'reduced' | 'off';
export type UIDensity = 'compact' | 'comfortable' | 'spacious';
export type SidebarAppearance = 'glass' | 'solid' | 'minimal';

export interface ThemePalette {
  bgPrimary: string;
  bgSecondary: string;
  bgTertiary: string;
  metallicSilver: string;
  brightSilver: string;
  accentPrimary: string;
  accentNeon: string;
  holoBlue: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  isLight?: boolean;
}

export interface ThemeDefinition {
  id: string;
  name: string;
  description: string;
  isBuiltIn: boolean;
  palette: ThemePalette;
}

export interface AppearanceSettings {
  activeThemeId: string;
  customAccentHex: string | null;
  backgroundBrightness: number; // 0.75 - 1.25
  glassTransparency: number; // 0.35 - 0.95
  glowIntensity: number; // 0 - 1
  borderIntensity: number; // 0.1 - 1
  animationIntensity: AnimationIntensity;
  uiDensity: UIDensity;
  fontSize: number; // 12 - 17
  sidebarAppearance: SidebarAppearance;
}

export const BUILT_IN_THEMES: ThemeDefinition[] = [
  {
    id: 'ultron-crimson',
    name: 'ULTRON Crimson',
    description: 'Signature metallic obsidian with crimson core lighting',
    isBuiltIn: true,
    palette: {
      bgPrimary: '#090A0E',
      bgSecondary: '#12151B',
      bgTertiary: '#181C24',
      metallicSilver: '#C0C5CE',
      brightSilver: '#E5E7EB',
      accentPrimary: '#D7193F',
      accentNeon: '#FF244F',
      holoBlue: '#57C7FF',
      textPrimary: '#F4F5F7',
      textSecondary: '#C0C5CE',
      textMuted: '#8B929E',
    },
  },
  {
    id: 'midnight-silver',
    name: 'Midnight Silver',
    description: 'Stealth titanium surfaces with cool chrome highlights',
    isBuiltIn: true,
    palette: {
      bgPrimary: '#0B0D12',
      bgSecondary: '#141821',
      bgTertiary: '#1C222E',
      metallicSilver: '#C8D0DC',
      brightSilver: '#F1F5F9',
      accentPrimary: '#94A3B8',
      accentNeon: '#CBD5E1',
      holoBlue: '#60A5FA',
      textPrimary: '#F8FAFC',
      textSecondary: '#CBD5E1',
      textMuted: '#7C889B',
    },
  },
  {
    id: 'holographic-blue',
    name: 'Holographic Blue',
    description: 'Deep space navy with high-clarity cyan telemetry',
    isBuiltIn: true,
    palette: {
      bgPrimary: '#070B12',
      bgSecondary: '#0E1522',
      bgTertiary: '#152033',
      metallicSilver: '#B8C7D9',
      brightSilver: '#E2EEFF',
      accentPrimary: '#0EA5E9',
      accentNeon: '#38BDF8',
      holoBlue: '#7DD3FC',
      textPrimary: '#F0F7FF',
      textSecondary: '#B8C7D9',
      textMuted: '#7B90A8',
    },
  },
  {
    id: 'cyber-purple',
    name: 'Cyber Purple',
    description: 'Dark carbon chassis with ultraviolet neural accents',
    isBuiltIn: true,
    palette: {
      bgPrimary: '#0A0812',
      bgSecondary: '#131021',
      bgTertiary: '#1C1730',
      metallicSilver: '#C4BFD6',
      brightSilver: '#EBE8F5',
      accentPrimary: '#8B5CF6',
      accentNeon: '#A78BFA',
      holoBlue: '#38BDF8',
      textPrimary: '#F5F3FF',
      textSecondary: '#C4BFD6',
      textMuted: '#8B83A8',
    },
  },
  {
    id: 'emerald-matrix',
    name: 'Emerald Matrix',
    description: 'Tactical slate with precision emerald terminal glow',
    isBuiltIn: true,
    palette: {
      bgPrimary: '#070D0B',
      bgSecondary: '#0E1815',
      bgTertiary: '#14241F',
      metallicSilver: '#B7C9C2',
      brightSilver: '#E2F0EA',
      accentPrimary: '#10B981',
      accentNeon: '#34D399',
      holoBlue: '#57C7FF',
      textPrimary: '#ECFDF5',
      textSecondary: '#B7C9C2',
      textMuted: '#748F85',
    },
  },
  {
    id: 'pure-black',
    name: 'Pure Black',
    description: 'Zero-glare OLED void with sharp crimson indicators',
    isBuiltIn: true,
    palette: {
      bgPrimary: '#000000',
      bgSecondary: '#0A0A0D',
      bgTertiary: '#121217',
      metallicSilver: '#B4B8C0',
      brightSilver: '#E5E7EB',
      accentPrimary: '#D7193F',
      accentNeon: '#FF244F',
      holoBlue: '#57C7FF',
      textPrimary: '#FFFFFF',
      textSecondary: '#B4B8C0',
      textMuted: '#717682',
    },
  },
  {
    id: 'light-chrome',
    name: 'Light Chrome',
    description: 'Precision brushed-aluminum daylight command surface',
    isBuiltIn: true,
    palette: {
      bgPrimary: '#EEF1F5',
      bgSecondary: '#FFFFFF',
      bgTertiary: '#E2E7EE',
      metallicSilver: '#64748B',
      brightSilver: '#334155',
      accentPrimary: '#C81438',
      accentNeon: '#E11D48',
      holoBlue: '#0284C7',
      textPrimary: '#0F172A',
      textSecondary: '#334155',
      textMuted: '#64748B',
      isLight: true,
    },
  },
];

export const DEFAULT_APPEARANCE: AppearanceSettings = {
  activeThemeId: 'ultron-crimson',
  customAccentHex: null,
  backgroundBrightness: 1,
  glassTransparency: 0.72,
  glowIntensity: 0.65,
  borderIntensity: 0.55,
  animationIntensity: 'full',
  uiDensity: 'comfortable',
  fontSize: 14,
  sidebarAppearance: 'glass',
};

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}
