import React, { useEffect, useState } from 'react';
import { Activity, Cpu, Gauge, HardDrive } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { SystemTelemetry } from '@/types/electron';

function formatBytes(bytes: number): string {
  const gb = bytes / (1024 * 1024 * 1024);
  return `${gb.toFixed(1)} GB`;
}

export const PerformancePage: React.FC = () => {
  const [telemetry, setTelemetry] = useState<SystemTelemetry | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchTelemetry = async () => {
      if (!window.ultronAPI) return;
      try {
        const data = await window.ultronAPI.system.getTelemetry();
        if (mounted) setTelemetry(data);
      } catch {
        // ignore
      }
    };
    fetchTelemetry();
    const timer = setInterval(fetchTelemetry, 3000);
    return () => {
      mounted = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-[var(--accent-neon)]" />
            <h1 className="font-display text-2xl font-bold text-[var(--bright-silver)]">
              Performance Monitor
            </h1>
            <StatusBadge
              label={telemetry ? 'LIVE OS TELEMETRY' : 'BROWSER PREVIEW'}
              tone={telemetry ? 'info' : 'neutral'}
            />
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Real-time host resource telemetry and AI inference metrics.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <GlassPanel className="p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>RAM Usage</span>
            <HardDrive className="h-4 w-4 text-[var(--holo-blue)]" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
            {telemetry ? `${telemetry.ramUsagePercent}%` : 'N/A'}
          </div>
          <div className="mt-1 text-[11px] text-[var(--text-muted)]">
            {telemetry
              ? `${formatBytes(telemetry.usedRamBytes)} / ${formatBytes(telemetry.totalRamBytes)}`
              : 'Requires Electron IPC'}
          </div>
        </GlassPanel>

        <GlassPanel className="p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>CPU Cores</span>
            <Cpu className="h-4 w-4 text-[var(--accent-neon)]" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
            {telemetry ? `${telemetry.cpuCores} Threads` : 'N/A'}
          </div>
          <div className="mt-1 truncate text-[11px] text-[var(--text-muted)]">
            {telemetry ? telemetry.cpuModel : 'Requires Electron IPC'}
          </div>
        </GlassPanel>

        <GlassPanel className="p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>GPU / VRAM</span>
            <Gauge className="h-4 w-4 text-[var(--text-muted)]" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-[var(--text-secondary)]">
            Pending
          </div>
          <div className="mt-1 text-[11px] text-[var(--text-muted)]">
            GPU probe not yet connected
          </div>
        </GlassPanel>

        <GlassPanel className="p-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>Inference Speed</span>
            <Activity className="h-4 w-4 text-[var(--text-muted)]" />
          </div>
          <div className="mt-2 font-display text-2xl font-bold text-[var(--text-secondary)]">
            0.0 tok/s
          </div>
          <div className="mt-1 text-[11px] text-[var(--text-muted)]">
            Ollama runtime idle
          </div>
        </GlassPanel>
      </div>
    </div>
  );
};
