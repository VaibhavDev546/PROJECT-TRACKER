import { MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

/** items: [{ label, icon, onSelect, danger, disabled, hidden }] */
export default function ActionMenu({ items, label = 'Actions' }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={label}><MoreHorizontal /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {items.filter((i) => !i.hidden).map(({ label: text, icon: Icon, onSelect, danger, disabled }) => (
          <DropdownMenuItem key={text} onSelect={onSelect} disabled={disabled} className={danger ? 'text-destructive' : ''}>
            {Icon && <Icon />} {text}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
