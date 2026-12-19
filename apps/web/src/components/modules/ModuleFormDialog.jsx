import FormDialog from '@/components/common/FormDialog';
import { SelectField, TextAreaField, TextField } from '@/components/common/FormFields';
import { moduleService } from '@/services/module.service';
import { moduleSchema } from '@/validations/schemas';
import { MODULE_STATUS } from '@/utils/constants';
import { toDateInput } from '@/utils/format';

export default function ModuleFormDialog({ open, onClose, projectId, module, onSaved }) {
  function save({ startDate, ...values }) {
    // Omit an untouched empty date so the server can set it when work starts.
    const body = startDate || module?.startDate ? { ...values, startDate } : values;
    return module ? moduleService.update(module.id, body) : moduleService.create(projectId, body);
  }
  return (
    <FormDialog
      open={open}
      onClose={onClose}
      onSaved={onSaved}
      title={module ? 'Edit module' : 'New module'}
      schema={moduleSchema}
      defaultValues={{
        name: module?.name ?? '',
        description: module?.description ?? '',
        status: module?.status ?? 'NOT_STARTED',
        startDate: toDateInput(module?.startDate),
        order: module ? String(module.order) : '',
      }}
      onSubmit={save}
    >
      <TextField name="name" label="Name" autoFocus />
      <TextAreaField name="description" label="Description" />
      <SelectField name="status" label="Status" options={MODULE_STATUS} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="startDate" label="Start date" type="date" />
        <TextField name="order" label="Display order" type="number" min="0" hint="Leave empty to add at the end" />
      </div>
    </FormDialog>
  );
}
