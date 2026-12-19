import * as M from '@radix-ui/react-dropdown-menu';
import { cn } from '@/utils/cn';

export const DropdownMenu = M.Root;
export const DropdownMenuTrigger = M.Trigger;
export const DropdownMenuSeparator = () => <M.Separator className="my-1 h-px bg-slate-200" />;
export const DropdownMenuLabel = (props) => <M.Label className="px-2 py-1.5 text-xs text-muted-foreground" {...props} />;

export const DropdownMenuContent = ({ className, ...props }) => (
  <M.Portal>
    <M.Content align="end" sideOffset={4} className={cn('z-50 min-w-[10rem] rounded-md border bg-white p-1 shadow-lg', className)} {...props} />
  </M.Portal>
);
export const DropdownMenuItem = ({ className, ...props }) => (
  <M.Item className={cn('flex cursor-pointer select-none items-center gap-2 rounded px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-muted data-[disabled]:opacity-50 [&_svg]:size-4', className)} {...props} />
);
