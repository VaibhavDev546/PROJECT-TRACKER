import FormDialog from '@/components/common/FormDialog';
import { SelectField, TextAreaField, TextField } from '@/components/common/FormFields';
import { featureService } from '@/services/feature.service';
import { featureSchema } from '@/validations/schemas';
import { FEATURE_STATUS, PRIORITY } from '@/utils/constants';
import { toDateInput } from '@/utils/format';

export default function FeatureFormDialog({ open, onClose, moduleId, feature, onSaved }) {
  return (
    <FormDialog
      open={open}
      onClose={onClose}
      onSaved={onSaved}
      title={feature ? 'Edit feature' : 'New feature'}
      schema={featureSchema}
      defaultValues={{
        name: feature?.name ?? '',
        description: feature?.description ?? '',
        status: feature?.status ?? 'PENDING',
        priority: feature?.priority ?? 'MEDIUM',
        dueDate: toDateInput(feature?.dueDate),
      }}
      onSubmit={(values) => (feature ? featureService.update(feature.id, values) : featureService.create(moduleId, values))}
    >
      <TextField name="name" label="Name" autoFocus />
      <TextAreaField name="description" label="Description" />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField name="status" label="Status" options={FEATURE_STATUS} />
        <SelectField name="priority" label="Priority" options={PRIORITY} />
      </div>
      <TextField name="dueDate" label="Due date" type="date" />
    </FormDialog>
  );
}
