import React from 'react';
import {
  Bot,
  CheckCircle2,
  FileCode2,
  Network,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { AgentMode } from '@/types/navigation';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { CommandComposer } from '@/components/composer/CommandComposer';

interface AgentWorkspacePageProps {
  mode: AgentMode;
  onModeChange: (mode: AgentMode) => void;
}

const TIMELINE_STAGES = [
  {
    id: 'reasoning',
    title: 'AI Reasoning Status',
    desc: 'Local model chain-of-thought & intent parsing',
    icon: Sparkles,
  },
  {
    id: 'tool-selection',
    title: 'Tool Selection',
    desc: 'Selecting local filesystem, terminal, or MCP tools',
    icon: Wrench,
  },
  {
    id: 'mcp-execution',
    title: 'MCP Server Execution',
    desc: 'Sandboxed tool invocation via connected MCP servers',
    icon: Network,
  },
  {
    id: 'file-modifications',
    title: 'File Modifications',
    desc: 'Atomic diffs & workspace file updates',
    icon: FileCode2,
  },
  {
    id: 'terminal-commands',
    title: 'Terminal Commands',
    desc: 'Build, lint, and runtime verification commands',
    icon: Terminal,
  },
  {
    id: 'verification',
    title: 'Verification',
    desc: 'Automated typecheck & test validation',
    icon: ShieldCheck,
  },
  {
    id: 'completion',
    title: 'Task Completion',
    desc: 'Final summary & artifact report',
    icon: CheckCircle2,
  },
];

export const AgentWorkspacePage: React.FC<AgentWorkspacePageProps> = ({
  mode,
  onModeChange,
}) => {
  return (
    <div className="mx-auto flex h-full max-w-6xl flex-col gap-5 pb-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-[var(--accent-neon)]" />
            <h1 className="font-display text-2xl font-bold text-[var(--bright-silver)]">
              Agent Workspace
            </h1>
            <StatusBadge label="RUNTIME IDLE" tone="offline" />
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Future-ready orchestration canvas for Ask, Plan, Agent, and Autonomous
            execution modes.
          </p>
        </div>

        <StatusBadge label="Ollama: Not Connected" tone="warning" />
      </div>

      <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Streaming Response & Composer */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <GlassPanel className="flex flex-1 flex-col justify-between p-5">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-chrome)] bg-[var(--bg-primary)]/80 shadow-glow-sm">
                <Play className="h-5 w-5 text-[var(--accent-neon)]" />
              </div>
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                Awaiting Local AI Runtime
              </h2>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
                Streaming responses, tool calls, and live reasoning will appear
                here once Ollama (Qwen3 4B) and MCP servers are connected in Phase 2.
              </p>
            </div>
          </GlassPanel>

          <CommandComposer mode={mode} onModeChange={onModeChange} compact />
        </div>

        {/* Right: Tool Execution Timeline */}
        <GlassPanel className="flex flex-col p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Tool Execution Timeline
            </h2>
            <span className="text-[11px] text-[var(--text-muted)]">
              Standby
            </span>
          </div>

          <div className="relative space-y-3 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-px before:bg-[var(--border-subtle)]">
            {TIMELINE_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div key={stage.id} className="relative flex items-start gap-3 pl-1">
                  <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)]">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="pt-0.5">
                    <div className="text-xs font-semibold text-[var(--text-secondary)]">
                      {stage.title}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      {stage.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
};
