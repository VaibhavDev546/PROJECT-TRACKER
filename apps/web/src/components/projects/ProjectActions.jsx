import { useState } from 'react';
import { Archive, Pencil, Trash2 } from 'lucide-react';
import ActionMenu from '@/components/common/ActionMenu';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import { useAction } from '@/hooks/useAction';
import { projectService } from '@/services/project.service';
import ProjectFormDialog from './ProjectFormDialog';

export default function ProjectActions({ project, onChanged, onDeleted = onChanged }) {
  const [dialog, setDialog] = useState(null);
  const { run } = useAction();
  const close = () => setDialog(null);
  return (
    <>
      <ActionMenu
        label={`Actions for ${project.name}`}
        items={[
          { label: 'Edit', icon: Pencil, onSelect: () => setDialog('edit') },
          {
            label: 'Archive',
            icon: Archive,
            hidden: project.status === 'ARCHIVED',
            onSelect: async () => {
              if (await run(() => projectService.setStatus(project.id, 'ARCHIVED'), 'Project archived')) onChanged();
            },
          },
          { label: 'Delete', icon: Trash2, danger: true, onSelect: () => setDialog('delete') },
        ]}
      />
      <ProjectFormDialog open={dialog === 'edit'} onClose={close} project={project} onSaved={onChanged} />
      <ConfirmDialog
        open={dialog === 'delete'}
        onClose={close}
        title={`Delete “${project.name}”?`}
        description="This permanently deletes its modules, features, notes and history."
        onConfirm={() => projectService.remove(project.id)}
        onDone={onDeleted}
      />
    </>
  );
}
