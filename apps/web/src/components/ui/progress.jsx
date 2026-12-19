import * as ProgressPrimitive from '@radix-ui/react-progress';
import { cn } from '@/utils/cn';

export const Progress = ({ value = 0, className, ...props }) => (
  <ProgressPrimitive.Root value={value} className={cn('relative h-2 w-full overflow-hidden rounded-full bg-muted', className)} {...props}>
    <ProgressPrimitive.Indicator className="h-full bg-primary transition-all" style={{ width: `${value}%` }} />
  </ProgressPrimitive.Root>
);
