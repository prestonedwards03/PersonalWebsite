import { cn } from '../lib/utils';

export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "rounded-lg border border-dark-border bg-dark-surface-200 text-dark-text-primary shadow-elevation-3",
        className
      )}
      {...props}
    />
  );
}
