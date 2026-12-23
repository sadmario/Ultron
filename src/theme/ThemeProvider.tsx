import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AppearanceSettings,
  BUILT_IN_THEMES,
  DEFAULT_APPEARANCE,
  hexToRgb,
  ThemeDefinition,
} from './themes';

const STORAGE_SETTINGS_KEY = 'ultron.appearance.settings.v1';
const STORAGE_CUSTOM_THEMES_KEY = 'ultron.appearance.customThemes.v1';

interface ThemeContextValue {
  settings: AppearanceSettings;
  themes: ThemeDefinition[];
  activeTheme: ThemeDefinition;
  updateSettings: (patch: Partial<AppearanceSettings>) => void;
  resetAppearance: () => void;
  createCustomTheme: (name: string, description?: string) => ThemeDefinition;
  renameCustomTheme: (id: string, name: string) => void;
  saveCurrentToCustomTheme: (id: string) => void;
  deleteCustomTheme: (id: string) => void;
  exportThemeConfig: () => string;
  importThemeConfig: (json: string) => { ok: boolean; error?: string };
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function loadSettings(): AppearanceSettings {
  try {
    const raw = localStorage.getItem(STORAGE_SETTINGS_KEY);
    if (!raw) return DEFAULT_APPEARANCE;
    return { ...DEFAULT_APPEARANCE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_APPEARANCE;
  }
}

function loadCustomThemes(): ThemeDefinition[] {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_THEMES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function applyThemeToDOM(theme: ThemeDefinition, settings: AppearanceSettings) {
  const root = document.documentElement;
  const p = theme.palette;
  const accentHex = settings.customAccentHex || p.accentPrimary;
  const accentRgb = hexToRgb(accentHex) || { r: 215, g: 25, b: 63 };
  const neonHex = settings.customAccentHex || p.accentNeon;
  const secRgb = hexToRgb(p.bgSecondary) || { r: 18, g: 21, b: 27 };
  const tertRgb = hexToRgb(p.bgTertiary) || { r: 24, g: 28, b: 36 };

  root.style.setProperty('--bg-primary', p.bgPrimary);
  root.style.setProperty('--bg-secondary', p.bgSecondary);
  root.style.setProperty('--bg-tertiary', p.bgTertiary);
  root.style.setProperty(
    '--surface-glass',
    `rgba(${secRgb.r}, ${secRgb.g}, ${secRgb.b}, ${settings.glassTransparency})`
  );
  root.style.setProperty(
    '--surface-elevated',
    `rgba(${tertRgb.r}, ${tertRgb.g}, ${tertRgb.b}, ${Math.min(0.96, settings.glassTransparency + 0.12)})`
  );
  root.style.setProperty('--metallic-silver', p.metallicSilver);
  root.style.setProperty('--bright-silver', p.brightSilver);
  root.style.setProperty('--accent-primary', accentHex);
  root.style.setProperty('--accent-neon', neonHex);
  root.style.setProperty(
    '--accent-soft',
    `rgba(${accentRgb.r}, ${accentRgb.g}, ${accentRgb.b}, ${0.14 + settings.glowIntensity * 0.1})`
  );
  root.style.setProperty(
    '--accent-glow',
    `rgba(${accentRgb.r}, ${accentRgb.g}, ${accentRgb.b}, ${0.55 * settings.glowIntensity})`
  );
  root.style.setProperty('--holo-blue', p.holoBlue);
  root.style.setProperty('--text-primary', p.textPrimary);
  root.style.setProperty('--text-secondary', p.textSecondary);
  root.style.setProperty('--text-muted', p.textMuted);

  const borderBase = p.isLight ? '15, 23, 42' : '192, 197, 206';
  root.style.setProperty(
    '--border-subtle',
    `rgba(${borderBase}, ${(0.08 + settings.borderIntensity * 0.14).toFixed(3)})`
  );
  root.style.setProperty(
    '--border-chrome',
    `rgba(${borderBase}, ${(0.16 + settings.borderIntensity * 0.24).toFixed(3)})`
  );

  root.style.setProperty('--bg-brightness', String(settings.backgroundBrightness));
  root.style.setProperty('--ui-font-size', `${settings.fontSize}px`);

  const densityPad =
    settings.uiDensity === 'compact'
      ? '0.75rem'
      : settings.uiDensity === 'spacious'
        ? '1.35rem'
        : '1rem';
  root.style.setProperty('--ui-density-pad', densityPad);

  const animDuration =
    settings.animationIntensity === 'off'
      ? '0ms'
      : settings.animationIntensity === 'reduced'
        ? '100ms'
        : '220ms';
  root.style.setProperty('--anim-duration', animDuration);

  root.classList.toggle('no-animations', settings.animationIntensity === 'off');
  root.classList.toggle('dark', !p.isLight);
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppearanceSettings>(loadSettings);
  const [customThemes, setCustomThemes] = useState<ThemeDefinition[]>(loadCustomThemes);

  // Ensure customThemes is always an array
  const safeCustomThemes = useMemo(
    () => (Array.isArray(customThemes) ? customThemes : []),
    [customThemes]
  );

  const themes = useMemo(
    () => [...BUILT_IN_THEMES, ...safeCustomThemes],
    [safeCustomThemes]
  );

  const activeTheme = useMemo(
    () => themes.find((t) => t.id === settings.activeThemeId) || BUILT_IN_THEMES[0],
    [themes, settings.activeThemeId]
  );

  useEffect(() => {
    applyThemeToDOM(activeTheme, settings);
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage quota errors
    }
  }, [activeTheme, settings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CUSTOM_THEMES_KEY, JSON.stringify(safeCustomThemes));
    } catch {
      // ignore
    }
  }, [safeCustomThemes]);

  const updateSettings = (patch: Partial<AppearanceSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const resetAppearance = () => {
    setSettings(DEFAULT_APPEARANCE);
  };

  const createCustomTheme = (name: string, description = 'Custom user theme'): ThemeDefinition => {
    const id = `custom-${Date.now()}`;
    const newTheme: ThemeDefinition = {
      id,
      name: name.trim() || 'Custom Theme',
      description,
      isBuiltIn: false,
      palette: {
        ...activeTheme.palette,
        accentPrimary: settings.customAccentHex || activeTheme.palette.accentPrimary,
        accentNeon: settings.customAccentHex || activeTheme.palette.accentNeon,
      },
    };
    setCustomThemes((prev) => [...(Array.isArray(prev) ? prev : []), newTheme]);
    setSettings((prev) => ({ ...prev, activeThemeId: id, customAccentHex: null }));
    return newTheme;
  };

  const renameCustomTheme = (id: string, name: string) => {
    setCustomThemes((prev) =>
      (Array.isArray(prev) ? prev : []).map((t) =>
        t.id === id && !t.isBuiltIn ? { ...t, name: name.trim() || t.name } : t
      )
    );
  };

  const saveCurrentToCustomTheme = (id: string) => {
    setCustomThemes((prev) =>
      (Array.isArray(prev) ? prev : []).map((t) =>
        t.id === id && !t.isBuiltIn
          ? {
              ...t,
              palette: {
                ...activeTheme.palette,
                accentPrimary: settings.customAccentHex || activeTheme.palette.accentPrimary,
                accentNeon: settings.customAccentHex || activeTheme.palette.accentNeon,
              },
            }
          : t
      )
    );
  };

  const deleteCustomTheme = (id: string) => {
    setCustomThemes((prev) =>
      (Array.isArray(prev) ? prev : []).filter((t) => t.id !== id || t.isBuiltIn)
    );
    if (settings.activeThemeId === id) {
      setSettings((prev) => ({ ...prev, activeThemeId: BUILT_IN_THEMES[0].id }));
    }
  };

  const exportThemeConfig = () => {
    return JSON.stringify(
      {
        version: 1,
        settings,
        customThemes: safeCustomThemes,
      },
      null,
      2
    );
  };

  const importThemeConfig = (json: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(json);
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'Invalid JSON structure.' };
      }
      if (Array.isArray(parsed.customThemes)) {
        setCustomThemes(parsed.customThemes);
      }
      if (parsed.settings && typeof parsed.settings === 'object') {
        setSettings({ ...DEFAULT_APPEARANCE, ...parsed.settings });
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Failed to parse JSON' };
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        settings,
        themes,
        activeTheme,
        updateSettings,
        resetAppearance,
        createCustomTheme,
        renameCustomTheme,
        saveCurrentToCustomTheme,
        deleteCustomTheme,
        exportThemeConfig,
        importThemeConfig,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
