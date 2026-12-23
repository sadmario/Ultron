import React, { useRef, useState } from 'react';
import {
  Paperclip,
  Send,
  Square,
  Sparkles,
  ChevronDown,
  AlertCircle,
} from 'lucide-react';
import { AgentMode } from '@/types/navigation';
import { cn } from '@/lib/utils';

interface CommandComposerProps {
  mode: AgentMode;
  onModeChange: (mode: AgentMode) => void;
  onSubmit?: (prompt: string, files: File[]) => void;
  isGenerating?: boolean;
  onStop?: () => void;
  compact?: boolean;
}

const MODES: { id: AgentMode; label: string; desc: string }[] = [
  { id: 'ask', label: 'Ask', desc: 'Direct Q&A without file edits' },
  { id: 'plan', label: 'Plan', desc: 'Architecture & step-by-step blueprint' },
  { id: 'agent', label: 'Agent', desc: 'Tool-assisted local execution' },
  { id: 'autonomous', label: 'Autonomous', desc: 'Multi-step self-verifying loop' },
];

export const CommandComposer: React.FC<CommandComposerProps> = ({
  mode,
  onModeChange,
  onSubmit,
  isGenerating = false,
  onStop,
  compact = false,
}) => {
  const [prompt, setPrompt] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [selectedModel, setSelectedModel] = useState('qwen3:4b (Ollama — Not Connected)');
  const [notice, setNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSend = () => {
    const trimmed = prompt.trim();
    if (!trimmed) return;
    if (onSubmit) {
      onSubmit(trimmed, attachedFiles);
    } else {
      setNotice(
        'Ollama runtime is not connected yet. Connect Ollama with Qwen3 4B in Model Manager to execute prompts.'
      );
    }
    setPrompt('');
    setAttachedFiles([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="ultron-glass chrome-border rounded-2xl p-3.5 shadow-panel">
      {/* Mode & Model Bar */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-0.5">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onModeChange(m.id)}
              title={m.desc}
              className={cn(
                'rounded-md px-2.5 py-1 text-xs font-medium transition-all',
                mode === m.id
                  ? 'bg-[var(--accent-soft)] text-[var(--text-primary)] border border-[var(--accent-primary)]/50 shadow-glow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-transparent'
              )}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex items-center">
            <Sparkles className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-[var(--accent-neon)]" />
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="h-7 appearance-none rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/80 pl-8 pr-7 text-xs font-medium text-[var(--text-secondary)] focus:border-[var(--border-chrome)] focus:outline-none"
            >
              <option value="qwen3:4b (Ollama — Not Connected)">
                qwen3:4b (Ollama — Not Connected)
              </option>
              <option value="custom-local (Pending)">
                Custom Local Model (Pending)
              </option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 h-3 w-3 text-[var(--text-muted)]" />
          </div>
        </div>
      </div>

      {/* Multiline Input */}
      <textarea
        value={prompt}
        onChange={(e) => {
          setPrompt(e.target.value);
          if (notice) setNotice(null);
        }}
        onKeyDown={handleKeyDown}
        rows={compact ? 2 : 3}
        placeholder="Issue a command to ULTRON... (Shift+Enter for new line)"
        className="w-full resize-none bg-transparent px-1 py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
      />

      {/* Attached Files */}
      {attachedFiles.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {attachedFiles.map((file, idx) => (
            <span
              key={`${file.name}-${idx}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
            >
              {file.name}
              <button
                type="button"
                onClick={() =>
                  setAttachedFiles((prev) => prev.filter((_, i) => i !== idx))
                }
                className="text-[var(--text-muted)] hover:text-[var(--accent-neon)]"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Honest Runtime Notice */}
      {notice && (
        <div className="mt-2 flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
          <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
          <span>{notice}</span>
        </div>
      )}

      {/* Action Footer */}
      <div className="mt-2.5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5">
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files || []);
              if (files.length) setAttachedFiles((prev) => [...prev, ...files]);
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-chrome)] hover:text-[var(--text-primary)]"
          >
            <Paperclip className="h-3.5 w-3.5" />
            <span>Attach</span>
          </button>
          <span className="hidden text-[11px] text-[var(--text-muted)] sm:inline">
            Mode: <strong className="text-[var(--text-secondary)]">{mode.toUpperCase()}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isGenerating ? (
            <button
              type="button"
              onClick={onStop}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-neon)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] shadow-glow-sm transition-all"
            >
              <Square className="h-3.5 w-3.5 fill-current text-[var(--accent-neon)]" />
              <span>Stop</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSend}
              disabled={!prompt.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-4 py-1.5 text-xs font-semibold text-white shadow-glow-sm transition-all hover:bg-[var(--accent-neon)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Execute</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
