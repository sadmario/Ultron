import React from 'react';
import {
  Network,
  Plus,
  ShieldAlert,
  Terminal,
  Wrench,
} from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { StatusBadge } from '@/components/ui/StatusBadge';

const FUTURE_MCP_TARGETS = [
  'GitHub',
  'Supabase',
  'Vercel',
  'Filesystem',
  'Git',
  'Playwright',
  'PostgreSQL',
  'Docker',
];

export const McpHubPage: React.FC = () => {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Network className="h-5 w-5 text-[var(--accent-neon)]" />
            <h1 className="font-display text-2xl font-bold text-[var(--bright-silver)]">
              MCP Hub
            </h1>
            <StatusBadge label="0 CONNECTED" tone="offline" />
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Dynamic Model Context Protocol server registry, tool toggles, and
            execution logs.
          </p>
        </div>

        <button
          disabled
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-semibold text-white opacity-50"
          title="Dynamic MCP server registration will be enabled in Phase 2"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add MCP Server</span>
        </button>
      </div>

      {/* Supported Future Targets */}
      <GlassPanel className="p-5">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          Supported Integration Targets (Disconnected)
        </h2>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {FUTURE_MCP_TARGETS.map((name) => (
            <div
              key={name}
              className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-2.5"
            >
              <span className="text-xs font-medium text-[var(--text-primary)]">
                {name}
              </span>
              <StatusBadge label="Offline" tone="offline" />
            </div>
          ))}
        </div>
      </GlassPanel>

      {/* Tools & Execution Logs */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <GlassPanel className="p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            <Wrench className="h-4 w-4 text-[var(--holo-blue)]" />
            <span>Discovered Tools</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-4 text-xs text-[var(--text-muted)]">
            <ShieldAlert className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
            <span>
              No MCP servers connected. Tool discovery and enable/disable
              toggles will populate dynamically once a server is added.
            </span>
          </div>
        </GlassPanel>

        <GlassPanel className="p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            <Terminal className="h-4 w-4 text-[var(--accent-neon)]" />
            <span>Execution Logs</span>
          </div>
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-4 font-mono text-[11px] text-[var(--text-muted)]">
            [MCP] Waiting for server transport initialization...
          </div>
        </GlassPanel>
      </div>
    </div>
  );
};
