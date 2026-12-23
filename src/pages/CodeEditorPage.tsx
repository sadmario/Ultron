import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Code2 } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { useTheme } from '@/theme/ThemeProvider';

const SAMPLE_CODE = `// ULTRON Local AI Development Environment
// Monaco Editor Foundation — Ready for Workspace File Binding

export interface UltronAgentConfig {
  model: 'qwen3:4b';
  runtime: 'ollama';
  mcpEnabled: boolean;
}

export const defaultConfig: UltronAgentConfig = {
  model: 'qwen3:4b',
  runtime: 'ollama',
  mcpEnabled: true,
};
`;

export const CodeEditorPage: React.FC = () => {
  const { activeTheme } = useTheme();
  const [code, setCode] = useState(SAMPLE_CODE);

  return (
    <div className="mx-auto flex h-full max-w-6xl flex-col gap-4 pb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Code2 className="h-5 w-5 text-[var(--accent-neon)]" />
          <h1 className="font-display text-2xl font-bold text-[var(--bright-silver)]">
            Code Editor
          </h1>
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          ultron.config.ts (Buffer)
        </span>
      </div>

      <GlassPanel className="flex-1 overflow-hidden p-1">
        <Editor
          height="100%"
          defaultLanguage="typescript"
          value={code}
          onChange={(val) => setCode(val ?? '')}
          theme={activeTheme.palette.isLight ? 'light' : 'vs-dark'}
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            fontFamily: 'JetBrains Mono, Consolas, monospace',
            padding: { top: 14 },
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </GlassPanel>
    </div>
  );
};
