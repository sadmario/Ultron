import React, { useState } from 'react';
import {
  Check,
  Download,
  Palette,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';
import {
  AnimationIntensity,
  hexToRgb,
  rgbToHex,
  SidebarAppearance,
  UIDensity,
} from '@/theme/themes';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { cn } from '@/lib/utils';

export const SettingsPage: React.FC = () => {
  const {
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
  } = useTheme();

  const currentAccent = settings.customAccentHex || activeTheme.palette.accentPrimary;
  const rgb = hexToRgb(currentAccent) || { r: 215, g: 25, b: 63 };

  const [newThemeName, setNewThemeName] = useState('');
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleHexChange = (val: string) => {
    const formatted = val.startsWith('#') ? val : `#${val}`;
    if (/^#[0-9a-fA-F]{6}$/.test(formatted)) {
      updateSettings({ customAccentHex: formatted.toUpperCase() });
    }
  };

  const handleRgbChange = (channel: 'r' | 'g' | 'b', val: number) => {
    const next = { ...rgb, [channel]: val };
    updateSettings({ customAccentHex: rgbToHex(next.r, next.g, next.b) });
  };

  const handleCreateCustom = () => {
    if (!newThemeName.trim()) return;
    createCustomTheme(newThemeName.trim());
    setNewThemeName('');
    setStatusMsg('Custom theme created and activated.');
  };

  const handleExport = () => {
    const json = exportThemeConfig();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ultron-theme-config.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Theme configuration exported.');
  };

  const handleImport = () => {
    const res = importThemeConfig(importText);
    if (res.ok) {
      setImportText('');
      setStatusMsg('Theme configuration imported successfully.');
    } else {
      setStatusMsg(`Import failed: ${res.error}`);
    }
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-[var(--accent-neon)]" />
            <h1 className="font-display text-2xl font-bold text-[var(--bright-silver)]">
              Appearance &amp; Theme Engine
            </h1>
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Customize ULTRON&apos;s visual identity in real time. All changes persist
            automatically.
          </p>
        </div>

        <button
          onClick={() => {
            resetAppearance();
            setStatusMsg('Appearance reset to ULTRON Crimson defaults.');
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-chrome)] hover:text-[var(--text-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {statusMsg && (
        <div className="rounded-lg border border-[var(--border-chrome)] bg-[var(--accent-soft)] px-3.5 py-2 text-xs text-[var(--text-primary)]">
          {statusMsg}
        </div>
      )}

      {/* A. Theme Modes */}
      <GlassPanel className="p-5">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Theme Presets &amp; Custom Themes
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {themes.map((theme) => {
            const active = settings.activeThemeId === theme.id;
            return (
              <div
                key={theme.id}
                onClick={() =>
                  updateSettings({ activeThemeId: theme.id, customAccentHex: null })
                }
                className={cn(
                  'group relative cursor-pointer rounded-xl border p-3.5 transition-all',
                  active
                    ? 'border-[var(--accent-neon)] bg-[var(--bg-tertiary)] shadow-glow-sm'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 hover:border-[var(--border-chrome)]'
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-white/20"
                      style={{ backgroundColor: theme.palette.accentPrimary }}
                    />
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {theme.name}
                    </span>
                  </div>
                  {active && <Check className="h-3.5 w-3.5 text-[var(--accent-neon)]" />}
                </div>
                <p className="mt-1.5 line-clamp-2 text-[11px] text-[var(--text-muted)]">
                  {theme.description}
                </p>

                {!theme.isBuiltIn && (
                  <div
                    className="mt-2.5 flex items-center gap-1.5 border-t border-[var(--border-subtle)] pt-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => {
                        const next = prompt('Rename theme:', theme.name);
                        if (next) renameCustomTheme(theme.id, next);
                      }}
                      className="rounded px-1.5 py-0.5 text-[10px] text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                    >
                      Rename
                    </button>
                    <button
                      onClick={() => {
                        saveCurrentToCustomTheme(theme.id);
                        setStatusMsg(`Saved current accent to "${theme.name}".`);
                      }}
                      className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                    >
                      <Save className="h-2.5 w-2.5" /> Save
                    </button>
                    <button
                      onClick={() => deleteCustomTheme(theme.id)}
                      className="ml-auto rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--accent-neon)]"
                      title="Delete custom theme"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </GlassPanel>

      {/* B. Custom Accent Colour & C. Appearance Controls */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <GlassPanel className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Custom Accent Colour
            </h2>
            {settings.customAccentHex && (
              <button
                onClick={() => updateSettings({ customAccentHex: null })}
                className="text-xs text-[var(--holo-blue)] hover:underline"
              >
                Reset to Theme Accent
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <input
              type="color"
              value={currentAccent}
              onChange={(e) =>
                updateSettings({ customAccentHex: e.target.value.toUpperCase() })
              }
              className="h-12 w-16 cursor-pointer rounded-lg border border-[var(--border-chrome)] bg-transparent p-0.5"
            />
            <div className="flex-1">
              <label className="block text-[11px] text-[var(--text-muted)]">
                HEX
              </label>
              <input
                type="text"
                defaultValue={currentAccent}
                key={currentAccent}
                onBlur={(e) => handleHexChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleHexChange(e.currentTarget.value);
                }}
                className="mt-1 h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 font-mono text-xs text-[var(--text-primary)] focus:border-[var(--border-chrome)] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {(['r', 'g', 'b'] as const).map((ch) => (
              <div key={ch}>
                <label className="block text-[11px] uppercase text-[var(--text-muted)]">
                  {ch} ({rgb[ch]})
                </label>
                <input
                  type="range"
                  min={0}
                  max={255}
                  value={rgb[ch]}
                  onChange={(e) => handleRgbChange(ch, Number(e.target.value))}
                  className="mt-1 w-full accent-[var(--accent-primary)]"
                />
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel className="space-y-4 p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Surface, Lighting &amp; Layout Controls
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                <span>Glass Transparency</span>
                <span>{Math.round(settings.glassTransparency * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.35}
                max={0.95}
                step={0.05}
                value={settings.glassTransparency}
                onChange={(e) =>
                  updateSettings({ glassTransparency: Number(e.target.value) })
                }
                className="mt-1 w-full accent-[var(--accent-primary)]"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                <span>Glow Intensity</span>
                <span>{Math.round(settings.glowIntensity * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={settings.glowIntensity}
                onChange={(e) =>
                  updateSettings({ glowIntensity: Number(e.target.value) })
                }
                className="mt-1 w-full accent-[var(--accent-primary)]"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                <span>Border Intensity</span>
                <span>{Math.round(settings.borderIntensity * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={settings.borderIntensity}
                onChange={(e) =>
                  updateSettings({ borderIntensity: Number(e.target.value) })
                }
                className="mt-1 w-full accent-[var(--accent-primary)]"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                <span>Font Size</span>
                <span>{settings.fontSize}px</span>
              </div>
              <input
                type="range"
                min={12}
                max={17}
                step={1}
                value={settings.fontSize}
                onChange={(e) =>
                  updateSettings({ fontSize: Number(e.target.value) })
                }
                className="mt-1 w-full accent-[var(--accent-primary)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
            <div>
              <label className="block text-[11px] text-[var(--text-muted)]">
                Animation Intensity
              </label>
              <select
                value={settings.animationIntensity}
                onChange={(e) =>
                  updateSettings({
                    animationIntensity: e.target.value as AnimationIntensity,
                  })
                }
                className="mt-1 h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 text-xs text-[var(--text-primary)]"
              >
                <option value="full">Full</option>
                <option value="reduced">Reduced</option>
                <option value="off">Off (Disabled)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-[var(--text-muted)]">
                UI Density
              </label>
              <select
                value={settings.uiDensity}
                onChange={(e) =>
                  updateSettings({ uiDensity: e.target.value as UIDensity })
                }
                className="mt-1 h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 text-xs text-[var(--text-primary)]"
              >
                <option value="compact">Compact</option>
                <option value="comfortable">Comfortable</option>
                <option value="spacious">Spacious</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] text-[var(--text-muted)]">
                Sidebar Appearance
              </label>
              <select
                value={settings.sidebarAppearance}
                onChange={(e) =>
                  updateSettings({
                    sidebarAppearance: e.target.value as SidebarAppearance,
                  })
                }
                className="mt-1 h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 text-xs text-[var(--text-primary)]"
              >
                <option value="glass">Holographic Glass</option>
                <option value="solid">Solid Metallic</option>
                <option value="minimal">Minimal</option>
              </select>
            </div>
          </div>
        </GlassPanel>
      </div>

      {/* D. Custom Theme Creation & Import/Export */}
      <GlassPanel className="p-5">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Custom Theme Management &amp; Portability
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={newThemeName}
            onChange={(e) => setNewThemeName(e.target.value)}
            placeholder="New custom theme name..."
            className="h-9 min-w-[220px] flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-chrome)] focus:outline-none"
          />
          <button
            onClick={handleCreateCustom}
            disabled={!newThemeName.trim()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-neon)] disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Save as Custom Theme</span>
          </button>
          <button
            onClick={handleExport}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--border-chrome)] hover:text-[var(--text-primary)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export JSON</span>
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Paste exported theme JSON here to import..."
            className="h-9 flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-chrome)] focus:outline-none"
          />
          <button
            onClick={handleImport}
            disabled={!importText.trim()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-chrome)] disabled:opacity-40"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Import JSON</span>
          </button>
        </div>
      </GlassPanel>
    </div>
  );
};
