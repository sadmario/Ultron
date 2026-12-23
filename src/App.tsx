import React, { useState } from 'react';
import { Brain, FolderKanban, History, Terminal } from 'lucide-react';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { AgentMode, NavRoute } from '@/types/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { HomePage } from '@/pages/HomePage';
import { AgentWorkspacePage } from '@/pages/AgentWorkspacePage';
import { SettingsPage } from '@/pages/SettingsPage';
import { ModelManagerPage } from '@/pages/ModelManagerPage';
import { McpHubPage } from '@/pages/McpHubPage';
import { PerformancePage } from '@/pages/PerformancePage';
import { CodeEditorPage } from '@/pages/CodeEditorPage';
import { PlaceholderPage } from '@/pages/PlaceholderPage';

const AppShell: React.FC = () => {
  const [activeRoute, setActiveRoute] = useState<NavRoute>('home');
  const [agentMode, setAgentMode] = useState<AgentMode>('agent');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNewSession = () => {
    setActiveRoute('agent-workspace');
  };

  const renderPage = () => {
    switch (activeRoute) {
      case 'home':
        return (
          <HomePage
            mode={agentMode}
            onModeChange={setAgentMode}
            onNavigate={setActiveRoute}
          />
        );
      case 'agent-workspace':
        return (
          <AgentWorkspacePage mode={agentMode} onModeChange={setAgentMode} />
        );
      case 'settings':
        return <SettingsPage />;
      case 'model-manager':
        return <ModelManagerPage />;
      case 'mcp-hub':
        return <McpHubPage />;
      case 'performance':
        return <PerformancePage />;
      case 'code-editor':
        return <CodeEditorPage />;
      case 'projects':
        return (
          <PlaceholderPage
            title="Projects"
            description="Local workspace indexing, repository switching, and project-scoped context will be connected here."
            icon={FolderKanban}
          />
        );
      case 'terminal':
        return (
          <PlaceholderPage
            title="Terminal"
            description="Integrated PowerShell / PTY terminal host will be connected via Electron IPC in Phase 2."
            icon={Terminal}
          />
        );
      case 'task-history':
        return (
          <PlaceholderPage
            title="Task History"
            description="Persistent log of past agent sessions, diffs, and tool executions."
            icon={History}
          />
        );
      case 'memory':
        return (
          <PlaceholderPage
            title="Memory"
            description="Local vector memory and persistent project knowledge store."
            icon={Brain}
          />
        );
    }
  };

  return (
    <div className="relative flex h-screen w-screen overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Subtle Ambient Crimson & Holographic Lighting */}
      <div
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-25 blur-[120px]"
        style={{ background: 'var(--accent-primary)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full opacity-15 blur-[120px]"
        style={{ background: 'var(--holo-blue)' }}
      />

      {/* Left Sidebar */}
      <Sidebar
        activeRoute={activeRoute}
        onNavigate={setActiveRoute}
        onNewSession={handleNewSession}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
      />

      {/* Main Content Column */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <TopBar
          onNavigate={setActiveRoute}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="ultron-grid-bg flex-1 overflow-y-auto p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
};

export default App;
