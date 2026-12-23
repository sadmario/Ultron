export interface SystemTelemetry {
  platform: string;
  arch: string;
  hostname: string;
  cpuModel: string;
  cpuCores: number;
  totalRamBytes: number;
  usedRamBytes: number;
  ramUsagePercent: number;
  uptimeSeconds: number;
}

export interface UltronElectronAPI {
  window: {
    minimize: () => Promise<void>;
    maximizeToggle: () => Promise<boolean>;
    close: () => Promise<void>;
    isMaximized: () => Promise<boolean>;
    onMaximizedChanged: (callback: (maximized: boolean) => void) => () => void;
  };
  system: {
    getTelemetry: () => Promise<SystemTelemetry>;
  };
}

declare global {
  interface Window {
    ultronAPI?: UltronElectronAPI;
  }
}
