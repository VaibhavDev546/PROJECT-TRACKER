import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/utils/cn';

export function StatusBadge({ options, value }) {
  const option = options.find((o) => o.value === value);
  return <Badge className={cn('whitespace-nowrap', option?.tone ?? 'bg-muted')}>{option?.label ?? value}</Badge>;
}

export const ProgressValue = ({ value = 0, className }) => (
  <div className={cn('flex items-center gap-2', className)}>
    <Progress value={value} aria-label="Progress" />
    <span className="w-12 shrink-0 text-right text-xs font-medium tabular-nums">{Math.round(value)}%</span>
  </div>
);

export const PageHeader = ({ title, description, children }) => (
  <div className="flex flex-wrap items-start justify-between gap-3">
    <div className="min-w-0">
      <h1 className="break-words text-2xl font-semibold tracking-tight">{title}</h1>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
    </div>
    {children && <div className="flex flex-wrap gap-2">{children}</div>}
  </div>
);

export const Stat = ({ label, value }) => (
  <div className="rounded-lg border bg-white p-3">
    <p className="text-xs text-muted-foreground">{label}</p>
    <p className="mt-1 text-xl font-semibold tabular-nums">{value}</p>
  </div>
);
