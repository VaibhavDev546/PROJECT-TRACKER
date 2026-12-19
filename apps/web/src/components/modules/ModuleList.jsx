import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import ActionMenu from '@/components/common/ActionMenu';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import FilterSelect from '@/components/common/FilterSelect';
import { ProgressValue } from '@/components/common/Display';
import { Async, EmptyState } from '@/components/common/States';
import { useAction } from '@/hooks/useAction';
import { useAsync } from '@/hooks/useAsync';
import { moduleService } from '@/services/module.service';
import { MODULE_STATUS } from '@/utils/constants';
import { formatDate } from '@/utils/format';
import ModuleFormDialog from './ModuleFormDialog';

export default function ModuleList({ projectId, onChanged }) {
  const state = useAsync(async (signal) => (await moduleService.list(projectId, signal)).data, [projectId]);
  const [dialog, setDialog] = useState(null); // { type, module }
  const { run, busy } = useAction();

  const refresh = () => {
    state.reload();
    onChanged?.();
  };
  const mutate = async (action, message) => {
    if (await run(action, message)) refresh();
  };
  const move = (modules, index, step) => {
    const ids = modules.map((m) => m.id);
    [ids[index], ids[index + step]] = [ids[index + step], ids[index]];
    mutate(() => moduleService.reorder(projectId, ids));
  };
  const add = <Button onClick={() => setDialog({ type: 'form' })}><Plus /> Add module</Button>;

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Modules</h2>
        {add}
      </div>
      <Async state={state}>
        {(modules) => (modules.length === 0
          ? <EmptyState title="No modules yet" description="Break the project into modules to start tracking progress." />
          : (
            <div className="grid gap-4 md:grid-cols-2">
              {modules.map((module, index) => (
                <Card key={module.id} className="flex min-w-0 flex-col gap-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <Link to={`/modules/${module.id}`} className="min-w-0 truncate font-semibold hover:text-primary">{module.name}</Link>
                    <ActionMenu
                      label={`Actions for ${module.name}`}
                      items={[
                        { label: 'Edit', icon: Pencil, onSelect: () => setDialog({ type: 'form', module }) },
                        { label: 'Move up', icon: ArrowUp, disabled: busy || index === 0, onSelect: () => move(modules, index, -1) },
                        { label: 'Move down', icon: ArrowDown, disabled: busy || index === modules.length - 1, onSelect: () => move(modules, index, 1) },
                        { label: 'Delete', icon: Trash2, danger: true, onSelect: () => setDialog({ type: 'delete', module }) },
                      ]}
                    />
                  </div>
                  <p className="line-clamp-2 break-words text-sm text-muted-foreground">{module.description}</p>
                  <ProgressValue value={module.progress} />
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                    <FilterSelect aria-label={`Status of ${module.name}`} className="w-40" value={module.status} options={MODULE_STATUS}
                      onChange={(status) => mutate(() => moduleService.setStatus(module.id, status), 'Status updated')} />
                    <span className="text-xs text-muted-foreground">
                      {module.completedFeatures}/{module.totalFeatures} features · Updated {formatDate(module.updatedAt)}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          ))}
      </Async>
      <ModuleFormDialog open={dialog?.type === 'form'} onClose={() => setDialog(null)} projectId={projectId} module={dialog?.module} onSaved={refresh} />
      <ConfirmDialog
        open={dialog?.type === 'delete'}
        onClose={() => setDialog(null)}
        title={`Delete “${dialog?.module?.name}”?`}
        description="Its features and notes are deleted too."
        onConfirm={() => moduleService.remove(dialog.module.id)}
        onDone={refresh}
      />
    </section>
  );
}
