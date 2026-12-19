import { cn } from '@/utils/cn';

export const Card = ({ className, ...props }) => (
  <div className={cn('rounded-xl border bg-white shadow-sm', className)} {...props} />
);
export const CardHeader = ({ className, ...props }) => (
  <div className={cn('flex flex-wrap items-center justify-between gap-2 p-5 pb-0', className)} {...props} />
);
export const CardTitle = ({ className, ...props }) => (
  <h2 className={cn('font-semibold', className)} {...props} />
);
export const CardContent = ({ className, ...props }) => <div className={cn('p-5', className)} {...props} />;
