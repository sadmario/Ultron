import React from 'react';
import { cn } from '@/lib/utils';

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  elevated?: boolean;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  className,
  hoverable = false,
  elevated = false,
  children,
  ...props
}) => {
  return (
    <div
      className={cn(
        'ultron-glass rounded-xl',
        hoverable && 'ultron-glass-hover',
        elevated && 'bg-[var(--surface-elevated)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
