import FormDialog from '@/components/common/FormDialog';
import { SelectField, TagsField, TextAreaField, TextField } from '@/components/common/FormFields';
import { projectService } from '@/services/project.service';
import { projectSchema } from '@/validations/schemas';
import { PROJECT_STATUS } from '@/utils/constants';
import { toDateInput } from '@/utils/format';

export default function ProjectFormDialog({ open, onClose, project, onSaved }) {
  return (
    <FormDialog
      open={open}
      onClose={onClose}
      onSaved={onSaved}
      title={project ? 'Edit project' : 'New project'}
      className="max-w-2xl"
      schema={projectSchema}
      defaultValues={{
        name: project?.name ?? '',
        description: project?.description ?? '',
        technologies: project?.technologies ?? [],
        githubUrl: project?.githubUrl ?? '',
        liveUrl: project?.liveUrl ?? '',
        startDate: toDateInput(project?.startDate),
        targetDate: toDateInput(project?.targetDate),
        status: project?.status ?? 'PLANNING',
      }}
      onSubmit={(values) => (project ? projectService.update(project.id, values) : projectService.create(values))}
    >
      <TextField name="name" label="Name" autoFocus />
      <TextAreaField name="description" label="Description" />
      <TagsField name="technologies" label="Technologies" />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="githubUrl" label="GitHub URL" type="url" placeholder="https://github.com/…" />
        <TextField name="liveUrl" label="Live URL" type="url" placeholder="https://…" />
        <TextField name="startDate" label="Start date" type="date" />
        <TextField name="targetDate" label="Target date" type="date" />
      </div>
      <SelectField name="status" label="Status" options={PROJECT_STATUS} />
    </FormDialog>
  );
}
