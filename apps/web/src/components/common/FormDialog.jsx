import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';

/** Applies the API's "body.field" validation errors to the form. */
export function applyServerErrors(form, error) {
  const names = Object.keys(form.getValues());
  for (const { field, message } of error.errors ?? []) {
    const name = field.split('.')[1];
    if (names.includes(name)) form.setError(name, { message });
  }
  toast.error(error.message);
}

// Mounted only while open, so every opening starts from fresh defaults.
function Body({ schema, defaultValues, onSubmit, onClose, onSaved, submitLabel, children }) {
  const form = useForm({ resolver: zodResolver(schema), defaultValues });
  const busy = form.formState.isSubmitting;

  async function submit(values) {
    try {
      const res = await onSubmit(values);
      toast.success(res.message);
      onClose();
      onSaved?.(res.data);
    } catch (error) {
      applyServerErrors(form, error);
    }
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(submit)} noValidate className="space-y-4">
        {children}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose} disabled={busy}>Cancel</Button>
          <Button type="submit" disabled={busy}>{busy ? 'Saving…' : submitLabel}</Button>
        </div>
      </form>
    </FormProvider>
  );
}

export default function FormDialog({ open, onClose, title, className, submitLabel = 'Save', ...props }) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      {open && (
        <DialogContent title={title} className={className} onInteractOutside={(e) => e.preventDefault()}>
          <Body onClose={onClose} submitLabel={submitLabel} {...props} />
        </DialogContent>
      )}
    </Dialog>
  );
}
