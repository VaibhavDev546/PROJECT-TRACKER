import { AlertCircle, Inbox } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function EmptyState({ title, description, action, icon: Icon = Inbox }) {
  return (
    <Card className="flex flex-col items-center gap-2 border-dashed p-10 text-center">
      <Icon className="size-8 text-muted-foreground" />
      <p className="font-medium">{title}</p>
      {description && <p className="max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action}
    </Card>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <Card role="alert" className="flex flex-col items-center gap-3 p-10 text-center">
      <AlertCircle className="size-8 text-destructive" />
      <p className="font-medium">{error?.message || 'Something went wrong'}</p>
      {onRetry && <Button variant="outline" onClick={onRetry}>Try again</Button>}
    </Card>
  );
}

export const PageSkeleton = ({ count = 3 }) => (
  <div className="space-y-4" aria-busy="true" aria-label="Loading">
    <Skeleton className="h-8 w-56" />
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }, (_, i) => <Skeleton key={i} className="h-40" />)}
    </div>
  </div>
);

/** Renders loading, error or content for a useAsync result. */
export function Async({ state, skeleton = <PageSkeleton />, children }) {
  if (state.loading && !state.data) return skeleton;
  if (state.error) return <ErrorState error={state.error} onRetry={state.reload} />;
  return children(state.data);
}
