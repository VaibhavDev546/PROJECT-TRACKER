import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useAction } from '@/hooks/useAction';

export default function ConfirmDialog({ open, onClose, title, description, onConfirm, onDone, confirmLabel = 'Delete' }) {
  const { run, busy } = useAction();
  async function confirm() {
    if (await run(onConfirm)) {
      onClose();
      onDone?.();
    }
  }
  return (
    <Dialog open={open} onOpenChange={(v) => !v && !busy && onClose()}>
      <DialogContent title={title} description={description}>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose} disabled={busy}>Cancel</Button>
          <Button variant="destructive" onClick={confirm} disabled={busy}>{busy ? 'Working…' : confirmLabel}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
