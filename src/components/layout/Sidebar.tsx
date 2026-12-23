import React from 'react';
import {
  Activity,
  Bot,
  Brain,
  Code2,
  Cpu,
  FolderKanban,
  History,
  Home,
  Network,
  Plus,
  Settings,
  Terminal,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { NavRoute } from '@/types/navigation';
import { useTheme } from '@/theme/ThemeProvider';

interface SidebarProps {
  activeRoute: NavRoute;
  onNavigate: (route: NavRoute) => void;
  onNewSession: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

interface NavItem {
  id: NavRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  section: 'core' | 'system';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Command Center', icon: Home, section: 'core' },
  { id: 'agent-workspace', label: 'Agent Workspace', icon: Bot, section: 'core' },
  { id: 'projects', label: 'Projects', icon: FolderKanban, section: 'core' },
  { id: 'code-editor', label: 'Code Editor', icon: Code2, section: 'core' },
  { id: 'terminal', label: 'Terminal', icon: Terminal, section: 'core' },
  { id: 'mcp-hub', label: 'MCP Hub', icon: Network, section: 'system' },
  { id: 'model-manager', label: 'Model Manager', icon: Cpu, section: 'system' },
  { id: 'performance', label: 'Performance', icon: Activity, section: 'system' },
  { id: 'task-history', label: 'Task History', icon: History, section: 'system' },
  { id: 'memory', label: 'Memory', icon: Brain, section: 'system' },
  { id: 'settings', label: 'Settings', icon: Settings, section: 'system' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeRoute,
  onNavigate,
  onNewSession,
  collapsed,
  onToggleCollapse,
}) => {
  const { settings } = useTheme();

  const sidebarBg =
    settings.sidebarAppearance === 'solid'
      ? 'bg-[var(--bg-secondary)] border-r border-[var(--border-subtle)]'
      : settings.sidebarAppearance === 'minimal'
        ? 'bg-transparent border-r border-[var(--border-subtle)]/50'
        : 'bg-[var(--surface-glass)] backdrop-blur-xl border-r border-[var(--border-subtle)]';

  const coreItems = NAV_ITEMS.filter((i) => i.section === 'core');
  const systemItems = NAV_ITEMS.filter((i) => i.section === 'system');

  return (
    <aside
      className={cn(
        'flex h-full flex-col select-none transition-all duration-200',
        sidebarBg,
        collapsed ? 'w-[68px]' : 'w-[244px]'
      )}
    >
      {/* Brand Header */}
      <div className="flex h-14 items-center justify-between border-b border-[var(--border-subtle)] px-3.5">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
          title="ULTRON Command Center"
        >
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-chrome)] bg-gradient-to-br from-[var(--bg-tertiary)] to-[var(--bg-primary)] shadow-glow-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-neon)] shadow-[0_0_12px_var(--accent-neon)]" />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-[0.22em] text-[var(--bright-silver)]">
                ULTRON
              </span>
              <span className="mt-0.5 text-[9px] font-medium tracking-[0.16em] text-[var(--text-muted)]">
                LOCAL AI OS
              </span>
            </div>
          )}
        </button>

        <button
          onClick={onToggleCollapse}
          className="rounded-md p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* New Agent Session CTA */}
      <div className="p-3">
        <button
          onClick={onNewSession}
          className={cn(
            'group flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--accent-primary)]/50 bg-[var(--accent-soft)] px-3 py-2 text-xs font-semibold tracking-wide text-[var(--text-primary)] transition-all hover:border-[var(--accent-neon)] hover:shadow-glow-sm',
            collapsed && 'px-0'
          )}
          title="New Agent Session"
        >
          <Plus className="h-4 w-4 text-[var(--accent-neon)] transition-transform group-hover:rotate-90" />
          {!collapsed && <span>New Agent Session</span>}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-4 overflow-y-auto px-2.5 pb-4">
        <div className="space-y-0.5">
          {!collapsed && (
            <div className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Workspace
            </div>
          )}
          {coreItems.map((item) => {
            const Icon = item.icon;
            const active = activeRoute === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                title={collapsed ? item.label : undefined}
                className={cn(
                  'group relative flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-all',
                  active
                    ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] border border-[var(--border-chrome)] shadow-glow-sm'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]/60 hover:text-[var(--text-primary)] border border-transparent',
                  collapsed && 'justify-center px-0'
                )}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-r bg-[var(--accent-neon)] shadow-[0_0_8px_var(--accent-neon)]" />
                )}
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0 transition-colors',
                    active
                      ? 'text-[var(--accent-neon)]'
                      : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                  )}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </div>

        <div className="space-y-0.5">
          {!collapsed && (
            <div className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Orchestration
            </div>
          )}
          {systemItems.map((item) => {
            const Icon = item.icon;
            const active = activeRoute === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                title={collapsed ? item.label : undefined}
                className={cn(
                  'group relative flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-all',
                  active
                    ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] border border-[var(--border-chrome)] shadow-glow-sm'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]/60 hover:text-[var(--text-primary)] border border-transparent',
                  collapsed && 'justify-center px-0'
                )}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-r bg-[var(--accent-neon)] shadow-[0_0_8px_var(--accent-neon)]" />
                )}
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0 transition-colors',
                    active
                      ? 'text-[var(--accent-neon)]'
                      : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                  )}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Footer Tagline */}
      {!collapsed && (
        <div className="border-t border-[var(--border-subtle)] px-3.5 py-2.5">
          <p className="text-[10px] font-medium tracking-[0.12em] text-[var(--text-muted)]">
            YOUR AI. YOUR MACHINE.
          </p>
        </div>
      )}
    </aside>
  );
};
