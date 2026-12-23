import React from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { StatusBadge } from '@/components/ui/StatusBadge';

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  title,
  description,
  icon: Icon,
}) => {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 pb-8">
      <div className="flex items-center gap-2.5">
        <Icon className="h-5 w-5 text-[var(--accent-neon)]" />
        <h1 className="font-display text-2xl font-bold text-[var(--bright-silver)]">
          {title}
        </h1>
        <StatusBadge label="PHASE 2 READY" tone="neutral" />
      </div>

      <GlassPanel className="p-8 text-center">
        <Icon className="mx-auto mb-3 h-8 w-8 text-[var(--text-muted)]" />
        <h2 className="text-sm font-semibold text-[var(--text-primary)]">
          {title} Module Initialized
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
          {description}
        </p>
      </GlassPanel>
    </div>
  );
};
