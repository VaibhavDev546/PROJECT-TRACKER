import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function FilterSelect({ value, onChange, options, allLabel, placeholder, className = 'w-44', ...props }) {
  return (
    <div className={className}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger {...props}><SelectValue placeholder={placeholder} /></SelectTrigger>
        <SelectContent>
          {allLabel && <SelectItem value="ALL">{allLabel}</SelectItem>}
          {options.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  );
}
