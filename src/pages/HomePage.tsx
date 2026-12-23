import React from 'react';
import {
  Activity,
  Bot,
  Cpu,
  FolderKanban,
  Network,
  Palette,
  Terminal,
  ArrowUpRight,
} from 'lucide-react';
import { AgentMode, NavRoute } from '@/types/navigation';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { CommandComposer } from '@/components/composer/CommandComposer';

interface HomePageProps {
  mode: AgentMode;
  onModeChange: (mode: AgentMode) => void;
  onNavigate: (route: NavRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  mode,
  onModeChange,
  onNavigate,
}) => {
  const quickActions: {
    label: string;
    desc: string;
    route: NavRoute;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      label: 'Agent Workspace',
      desc: 'Open execution timeline & reasoning view',
      route: 'agent-workspace',
      icon: Bot,
    },
    {
      label: 'Model Manager',
      desc: 'Configure Ollama & Qwen3 4B',
      route: 'model-manager',
      icon: Cpu,
    },
    {
      label: 'MCP Hub',
      desc: 'Connect GitHub, Supabase, Filesystem',
      route: 'mcp-hub',
      icon: Network,
    },
    {
      label: 'Appearance & Themes',
      desc: 'Customize palette, glass & glow',
      route: 'settings',
      icon: Palette,
    },
  ];

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 pb-8">
      {/* Hero Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <StatusBadge label="SYSTEM READY" tone="accent" pulse />
            <StatusBadge label="PHASE 1 FOUNDATION" tone="info" />
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--bright-silver)] md:text-4xl">
            ULTRON Command Center
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Universal Local Technology &amp; Resource Orchestration Network —{' '}
            <span className="text-[var(--text-secondary)]">
              YOUR AI. YOUR MACHINE. YOUR CONTROL.
            </span>
          </p>
        </div>

        <GlassPanel className="flex items-center gap-3 px-3.5 py-2">
          <Cpu className="h-4 w-4 text-[var(--accent-neon)]" />
          <div className="text-xs">
            <div className="font-semibold text-[var(--text-primary)]">
              Qwen3 4B (Target)
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">
              Ollama: Not Connected
            </div>
          </div>
        </GlassPanel>
      </div>

      {/* Command Composer */}
      <CommandComposer mode={mode} onModeChange={onModeChange} />

      {/* Quick Action Shortcuts */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <GlassPanel
              key={action.route}
              hoverable
              onClick={() => onNavigate(action.route)}
              className="group cursor-pointer p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--accent-neon)]">
                  <Icon className="h-4 w-4" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text-primary)]" />
              </div>
              <h3 className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
                {action.label}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {action.desc}
              </p>
            </GlassPanel>
          );
        })}
      </div>

      {/* Lower Telemetry & Activity Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <GlassPanel className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              <FolderKanban className="h-4 w-4 text-[var(--accent-neon)]" />
              <span>Active Workspace</span>
            </div>
            <button
              onClick={() => onNavigate('code-editor')}
              className="text-xs text-[var(--holo-blue)] hover:underline"
            >
              Open Editor
            </button>
          </div>
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-3">
            <div className="text-sm font-medium text-[var(--text-primary)]">
              Ultron Desktop
            </div>
            <div className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
              d:\Ultron
            </div>
          </div>
        </GlassPanel>

        <GlassPanel className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              <Terminal className="h-4 w-4 text-[var(--holo-blue)]" />
              <span>Recent Agent Activity</span>
            </div>
            <button
              onClick={() => onNavigate('task-history')}
              className="text-xs text-[var(--holo-blue)] hover:underline"
            >
              History
            </button>
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            No agent sessions executed yet. Connect Ollama and start a session in
            the Agent Workspace.
          </p>
        </GlassPanel>

        <GlassPanel className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              <Activity className="h-4 w-4 text-[var(--accent-neon)]" />
              <span>System Performance</span>
            </div>
            <button
              onClick={() => onNavigate('performance')}
              className="text-xs text-[var(--holo-blue)] hover:underline"
            >
              Monitor
            </button>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--text-muted)]">Inference Engine</span>
            <span className="font-mono text-[var(--text-secondary)]">Idle</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="text-[var(--text-muted)]">MCP Transport</span>
            <span className="font-mono text-[var(--text-secondary)]">
              0 Connected
            </span>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
};
