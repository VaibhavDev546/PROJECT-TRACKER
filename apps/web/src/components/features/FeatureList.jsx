import { useState } from 'react';
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import ActionMenu from '@/components/common/ActionMenu';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import FilterSelect from '@/components/common/FilterSelect';
import { StatusBadge } from '@/components/common/Display';
import { Async, EmptyState } from '@/components/common/States';
import { useAction } from '@/hooks/useAction';
import { useAsync } from '@/hooks/useAsync';
import { featureService } from '@/services/feature.service';
import { FEATURE_STATUS, PRIORITY } from '@/utils/constants';
import { formatDate } from '@/utils/format';
import FeatureFormDialog from './FeatureFormDialog';

export default function FeatureList({ moduleId, onChanged }) {
  const state = useAsync(async (signal) => (await featureService.list(moduleId, signal)).data, [moduleId]);
  const [status, setStatus] = useState('ALL');
  const [priority, setPriority] = useState('ALL');
  const [dialog, setDialog] = useState(null); // { type, feature }
  const { run, busy } = useAction();
  const filtered = status !== 'ALL' || priority !== 'ALL';

  const refresh = () => {
    state.reload();
    onChanged?.();
  };
  const mutate = async (action, message) => {
    if (await run(action, message)) refresh();
  };
  const move = (all, index, step) => {
    const ids = all.map((f) => f.id);
    [ids[index], ids[index + step]] = [ids[index + step], ids[index]];
    mutate(() => featureService.reorder(moduleId, ids));
  };

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <FilterSelect aria-label="Filter by status" value={status} onChange={setStatus} options={FEATURE_STATUS} allLabel="All statuses" />
        <FilterSelect aria-label="Filter by priority" value={priority} onChange={setPriority} options={PRIORITY} allLabel="All priorities" />
        <Button className="ml-auto" onClick={() => setDialog({ type: 'form' })}><Plus /> Add feature</Button>
      </div>
      <Async state={state}>
        {(all) => {
          const rows = all.filter((f) => (status === 'ALL' || f.status === status) && (priority === 'ALL' || f.priority === priority));
          if (!rows.length) return <EmptyState title={all.length ? 'No features match these filters' : 'No features yet'} />;
          return (
            <Card>
              <Table>
                <TableHeader>
                  <tr>
                    {['Feature', 'Status', 'Priority', 'Due', 'Completed'].map((h) => <TableHead key={h}>{h}</TableHead>)}
                    <TableHead><span className="sr-only">Actions</span></TableHead>
                  </tr>
                </TableHeader>
                <TableBody>
                  {rows.map((feature, index) => (
                    <TableRow key={feature.id}>
                      <TableCell className="min-w-[14rem] max-w-sm">
                        <p className="break-words font-medium">{feature.name}</p>
                        <p className="whitespace-pre-wrap break-words text-xs text-muted-foreground">{feature.description}</p>
                      </TableCell>
                      <TableCell>
                        <FilterSelect aria-label={`Status of ${feature.name}`} className="w-36" value={feature.status} options={FEATURE_STATUS}
                          onChange={(next) => mutate(() => featureService.setStatus(feature.id, next), 'Status updated')} />
                      </TableCell>
                      <TableCell><StatusBadge options={PRIORITY} value={feature.priority} /></TableCell>
                      <TableCell className="whitespace-nowrap">{formatDate(feature.dueDate)}</TableCell>
                      <TableCell className="whitespace-nowrap">{formatDate(feature.completedAt)}</TableCell>
                      <TableCell>
                        <ActionMenu
                          label={`Actions for ${feature.name}`}
                          items={[
                            { label: 'Edit', icon: Pencil, onSelect: () => setDialog({ type: 'form', feature }) },
                            { label: 'Move up', icon: ArrowUp, hidden: filtered, disabled: busy || index === 0, onSelect: () => move(all, index, -1) },
                            { label: 'Move down', icon: ArrowDown, hidden: filtered, disabled: busy || index === all.length - 1, onSelect: () => move(all, index, 1) },
                            { label: 'Delete', icon: Trash2, danger: true, onSelect: () => setDialog({ type: 'delete', feature }) },
                          ]}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          );
        }}
      </Async>
      <FeatureFormDialog open={dialog?.type === 'form'} onClose={() => setDialog(null)} moduleId={moduleId} feature={dialog?.feature} onSaved={refresh} />
      <ConfirmDialog
        open={dialog?.type === 'delete'}
        onClose={() => setDialog(null)}
        title={`Delete “${dialog?.feature?.name}”?`}
        onConfirm={() => featureService.remove(dialog.feature.id)}
        onDone={refresh}
      />
    </section>
  );
}
