import { useState } from 'react';
import { toast } from 'sonner';

/** Runs a mutation with toasts. Returns true on success. */
export function useAction() {
  const [busy, setBusy] = useState(false);
  async function run(action, success) {
    setBusy(true);
    try {
      const res = await action();
      toast.success(success || res?.message || 'Saved');
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    } finally {
      setBusy(false);
    }
  }
  return { run, busy };
}
