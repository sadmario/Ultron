import React from 'react';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  label: string;
  tone?: 'neutral' | 'accent' | 'info' | 'warning' | 'offline';
  pulse?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  tone = 'neutral',
  pulse = false,
  className,
}) => {
  const dotColor =
    tone === 'accent'
      ? 'bg-[var(--accent-neon)]'
      : tone === 'info'
        ? 'bg-[var(--holo-blue)]'
        : tone === 'warning'
          ? 'bg-amber-400'
          : tone === 'offline'
            ? 'bg-[var(--text-muted)]'
            : 'bg-[var(--metallic-silver)]';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 px-2 py-0.5 text-[11px] font-medium tracking-wide text-[var(--text-secondary)]',
        className
      )}
    >
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          dotColor,
          pulse && 'animate-pulse-slow shadow-[0_0_8px_currentColor]'
        )}
      />
      <span>{label}</span>
    </span>
  );
};
