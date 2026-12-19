import * as React from 'react';
import { cn } from '@/utils/cn';

const field = 'flex w-full rounded-md border bg-white px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 aria-[invalid=true]:border-destructive';

export const Input = React.forwardRef(({ className, ...props }, ref) => (
  <input ref={ref} className={cn(field, 'h-9', className)} {...props} />
));
Input.displayName = 'Input';

export const Textarea = React.forwardRef(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cn(field, 'min-h-[96px] py-2', className)} {...props} />
));
Textarea.displayName = 'Textarea';
