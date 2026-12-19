import { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import FilterSelect from './FilterSelect';

function Field({ name, label, hint, children }) {
  const { getFieldState, formState } = useFormContext();
  const error = getFieldState(name, formState).error;
  const message = error?.message || (Array.isArray(error) && error.find(Boolean)?.message);
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      {children(Boolean(error))}
      {hint && !message && <p className="text-xs text-muted-foreground">{hint}</p>}
      {message && <p className="text-xs text-destructive">{message}</p>}
    </div>
  );
}

export function TextField({ name, label, hint, ...props }) {
  const { register } = useFormContext();
  return (
    <Field name={name} label={label} hint={hint}>
      {(invalid) => <Input id={name} aria-invalid={invalid} {...register(name)} {...props} />}
    </Field>
  );
}

export function TextAreaField({ name, label, hint, ...props }) {
  const { register } = useFormContext();
  return (
    <Field name={name} label={label} hint={hint}>
      {(invalid) => <Textarea id={name} aria-invalid={invalid} {...register(name)} {...props} />}
    </Field>
  );
}

export function SelectField({ name, label, options }) {
  return (
    <Field name={name} label={label}>
      {() => (
        <Controller
          name={name}
          render={({ field }) => (
            <FilterSelect id={name} className="w-full" value={field.value} onChange={field.onChange} options={options} />
          )}
        />
      )}
    </Field>
  );
}

function TagInput({ id, value, onChange }) {
  const [draft, setDraft] = useState('');
  function add() {
    const next = draft.split(',').map((t) => t.trim()).filter(Boolean);
    if (next.length) onChange([...new Set([...value, ...next])]);
    setDraft('');
  }
  return (
    <>
      <Input
        id={id}
        value={draft}
        placeholder="Type and press Enter"
        onChange={(e) => setDraft(e.target.value)}
        onBlur={add}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            add();
          }
        }}
      />
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {value.map((tag) => (
            <Badge key={tag} className="gap-1 bg-muted">
              {tag}
              <button type="button" aria-label={`Remove ${tag}`} onClick={() => onChange(value.filter((t) => t !== tag))}>
                <X className="size-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}
    </>
  );
}

export function TagsField({ name, label }) {
  return (
    <Field name={name} label={label}>
      {() => <Controller name={name} render={({ field }) => <TagInput id={name} value={field.value} onChange={field.onChange} />} />}
    </Field>
  );
}
