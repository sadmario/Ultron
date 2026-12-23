import React, { useState } from 'react';
import {
  Cpu,
  Download,
  HardDrive,
  RefreshCw,
  Sliders,
  Trash2,
} from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { StatusBadge } from '@/components/ui/StatusBadge';

export const ModelManagerPage: React.FC = () => {
  const [contextLength, setContextLength] = useState(8192);
  const [pullModelName, setPullModelName] = useState('qwen3:4b');

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 text-[var(--accent-neon)]" />
            <h1 className="font-display text-2xl font-bold text-[var(--bright-silver)]">
              Model Manager
            </h1>
            <StatusBadge label="OLLAMA: NOT CONNECTED" tone="warning" />
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Local LLM orchestration for Ollama &amp; Qwen3 4B. No fabricated
            models are shown.
          </p>
        </div>

        <button
          disabled
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] opacity-60"
          title="Ollama daemon probe will be enabled in Phase 2"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Probe Ollama (localhost:11434)</span>
        </button>
      </div>

      {/* Download / Pull Model Interface */}
      <GlassPanel className="p-5">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Pull Local Model (Ollama)
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={pullModelName}
            onChange={(e) => setPullModelName(e.target.value)}
            placeholder="e.g. qwen3:4b"
            className="h-9 min-w-[240px] flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 font-mono text-xs text-[var(--text-primary)] focus:border-[var(--border-chrome)] focus:outline-none"
          />
          <button
            disabled
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-4 text-xs font-semibold text-white opacity-50"
            title="Requires active Ollama runtime"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Pull Model (Offline)</span>
          </button>
        </div>
      </GlassPanel>

      {/* Installed Models & Configuration */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <GlassPanel className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Installed Models
            </h2>
            <span className="text-xs text-[var(--text-muted)]">0 detected</span>
          </div>

          <div className="rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)]/40 p-8 text-center">
            <HardDrive className="mx-auto mb-2.5 h-7 w-7 text-[var(--text-muted)]" />
            <div className="text-sm font-semibold text-[var(--text-primary)]">
              No Ollama Models Detected
            </div>
            <p className="mx-auto mt-1 max-w-md text-xs text-[var(--text-muted)]">
              Start Ollama locally and connect it in Phase 2 to list installed
              models, sizes, warm-up status, and remove/default actions.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs text-[var(--text-secondary)]">
              <Trash2 className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              <span>Target Default: qwen3:4b</span>
            </div>
          </div>
        </GlassPanel>

        <GlassPanel className="space-y-4 p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            <Sliders className="h-4 w-4 text-[var(--accent-neon)]" />
            <span>Model Configuration</span>
          </div>

          <div>
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>Context Length</span>
              <span className="font-mono text-[var(--text-primary)]">
                {contextLength} tokens
              </span>
            </div>
            <input
              type="range"
              min={2048}
              max={32768}
              step={1024}
              value={contextLength}
              onChange={(e) => setContextLength(Number(e.target.value))}
              className="mt-2 w-full accent-[var(--accent-primary)]"
            />
          </div>

          <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Warm-up Status</span>
              <span className="text-[var(--text-secondary)]">Not Loaded</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Runtime</span>
              <span className="font-mono text-[var(--text-secondary)]">
                Ollama
              </span>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
};
