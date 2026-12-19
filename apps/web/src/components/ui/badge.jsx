import { cn } from '@/utils/cn';

export const Badge = ({ className, ...props }) => (
  <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium', className)} {...props} />
);
