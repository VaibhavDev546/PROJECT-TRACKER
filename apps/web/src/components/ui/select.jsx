import * as S from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

export const Select = S.Root;
export const SelectValue = S.Value;

export const SelectTrigger = ({ className, children, ...props }) => (
  <S.Trigger className={cn('flex h-9 w-full items-center justify-between gap-2 rounded-md border bg-white px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50 [&>span]:truncate', className)} {...props}>
    {children}
    <S.Icon><ChevronDown className="size-4 opacity-50" /></S.Icon>
  </S.Trigger>
);
export const SelectContent = ({ children }) => (
  <S.Portal>
    <S.Content position="popper" sideOffset={4} className="z-[60] max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-md border bg-white shadow-lg">
      <S.Viewport className="p-1">{children}</S.Viewport>
    </S.Content>
  </S.Portal>
);
export const SelectItem = ({ children, ...props }) => (
  <S.Item className="relative flex cursor-pointer select-none items-center rounded py-1.5 pl-7 pr-3 text-sm outline-none data-[highlighted]:bg-muted" {...props}>
    <S.ItemIndicator className="absolute left-2"><Check className="size-3.5" /></S.ItemIndicator>
    <S.ItemText>{children}</S.ItemText>
  </S.Item>
);
