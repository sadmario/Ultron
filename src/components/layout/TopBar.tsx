import React, { useEffect, useState } from 'react';
import {
  Bell,
  Copy,
  Cpu,
  FolderGit2,
  Minus,
  Network,
  Search,
  Settings,
  Square,
  X,
} from 'lucide-react';
import { NavRoute } from '@/types/navigation';
import { StatusBadge } from '@/components/ui/StatusBadge';

interface TopBarProps {
  onNavigate: (route: NavRoute) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onNavigate,
  searchQuery,
  onSearchChange,
}) => {
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    const api = window.ultronAPI;
    if (!api) return;
    api.window.isMaximized().then(setIsMaximized).catch(() => {});
    return api.window.onMaximizedChanged(setIsMaximized);
  }, []);

  const handleMinimize = () => window.ultronAPI?.window.minimize();
  const handleMaximize = async () => {
    if (!window.ultronAPI) return;
    const next = await window.ultronAPI.window.maximizeToggle();
    setIsMaximized(next);
  };
  const handleClose = () => window.ultronAPI?.window.close();

  return (
    <header className="drag-region flex h-14 shrink-0 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-4 backdrop-blur-xl">
      {/* Left: Project & Telemetry Status */}
      <div className="no-drag flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-2.5 py-1">
          <FolderGit2 className="h-3.5 w-3.5 text-[var(--accent-neon)]" />
          <span className="text-xs font-medium text-[var(--text-primary)]">
            d:\Ultron
          </span>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <StatusBadge label="Ollama: Not Connected" tone="offline" />
          <StatusBadge label="MCP: 0 Servers" tone="offline" />
          <StatusBadge label="GPU: Pending Probe" tone="neutral" />
        </div>
      </div>

      {/* Center: Global Command Search */}
      <div className="no-drag mx-4 hidden max-w-md flex-1 md:block">
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[var(--text-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search commands, files, models, MCP tools..."
            className="h-8 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/75 pl-8 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-chrome)] focus:outline-none"
          />
        </div>
      </div>

      {/* Right: Quick Actions & Window Controls */}
      <div className="no-drag flex items-center gap-1.5">
        <button
          onClick={() => onNavigate('model-manager')}
          className="rounded-md p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
          title="Model Manager"
        >
          <Cpu className="h-4 w-4" />
        </button>
        <button
          onClick={() => onNavigate('mcp-hub')}
          className="rounded-md p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
          title="MCP Hub"
        >
          <Network className="h-4 w-4" />
        </button>
        <button
          className="rounded-md p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
          title="Notifications"
        >
          <Bell className="h-4 w-4" />
        </button>
        <button
          onClick={() => onNavigate('settings')}
          className="rounded-md p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
          title="Appearance & Settings"
        >
          <Settings className="h-4 w-4" />
        </button>

        {/* Window Controls */}
        <div className="ml-2 flex items-center border-l border-[var(--border-subtle)] pl-2">
          <button
            onClick={handleMinimize}
            className="rounded-md p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
            title="Minimize"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={handleMaximize}
            className="rounded-md p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
            title={isMaximized ? 'Restore' : 'Maximize'}
          >
            {isMaximized ? (
              <Copy className="h-3.5 w-3.5" />
            ) : (
              <Square className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            onClick={handleClose}
            className="rounded-md p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-primary)] hover:text-white"
            title="Close"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
