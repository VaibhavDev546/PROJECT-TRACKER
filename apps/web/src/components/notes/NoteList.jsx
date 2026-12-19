import { useState } from 'react';
import { Eye, Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import ActionMenu from '@/components/common/ActionMenu';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import FormDialog from '@/components/common/FormDialog';
import { SelectField, TextAreaField, TextField } from '@/components/common/FormFields';
import { StatusBadge } from '@/components/common/Display';
import { Async, EmptyState } from '@/components/common/States';
import { useAsync } from '@/hooks/useAsync';
import { notesService } from '@/services/notes.service';
import { noteSchema } from '@/validations/schemas';
import { NOTE_TYPE } from '@/utils/constants';
import { formatDateTime } from '@/utils/format';
import NoteContent from './NoteContent';

const dates = (note) => `Created ${formatDateTime(note.createdAt)} · Updated ${formatDateTime(note.updatedAt)}`;

export default function NoteList({ moduleId, onChanged }) {
  const state = useAsync(async (signal) => (await notesService.list(moduleId, signal)).data, [moduleId]);
  const [dialog, setDialog] = useState(null); // { type, note }
  const close = () => setDialog(null);
  const note = dialog?.note;
  const refresh = () => {
    state.reload();
    onChanged?.();
  };

  return (
    <section className="space-y-3">
      <div className="flex justify-end">
        <Button onClick={() => setDialog({ type: 'form' })}><Plus /> Add note</Button>
      </div>
      <Async state={state}>
        {(notes) => (notes.length === 0
          ? <EmptyState title="No notes yet" description="Record decisions, bugs and implementation details." />
          : (
            <div className="grid gap-4 md:grid-cols-2">
              {notes.map((item) => (
                <Card key={item.id} className="min-w-0 space-y-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <button type="button" className="min-w-0 truncate text-left font-semibold hover:text-primary" onClick={() => setDialog({ type: 'view', note: item })}>
                      {item.title}
                    </button>
                    <ActionMenu
                      label={`Actions for ${item.title}`}
                      items={[
                        { label: 'View', icon: Eye, onSelect: () => setDialog({ type: 'view', note: item }) },
                        { label: 'Edit', icon: Pencil, onSelect: () => setDialog({ type: 'form', note: item }) },
                        { label: 'Delete', icon: Trash2, danger: true, onSelect: () => setDialog({ type: 'delete', note: item }) },
                      ]}
                    />
                  </div>
                  <StatusBadge options={NOTE_TYPE} value={item.noteType} />
                  <p className="line-clamp-3 whitespace-pre-wrap break-words text-sm text-muted-foreground">{item.content}</p>
                  <p className="text-xs text-muted-foreground">{dates(item)}</p>
                </Card>
              ))}
            </div>
          ))}
      </Async>

      <Dialog open={dialog?.type === 'view'} onOpenChange={(v) => !v && close()}>
        {dialog?.type === 'view' && (
          <DialogContent title={note.title} description={dates(note)} className="max-w-3xl">
            <StatusBadge options={NOTE_TYPE} value={note.noteType} />
            <div className="mt-3"><NoteContent content={note.content} /></div>
          </DialogContent>
        )}
      </Dialog>
      <FormDialog
        open={dialog?.type === 'form'}
        onClose={close}
        onSaved={refresh}
        title={note ? 'Edit note' : 'New note'}
        className="max-w-3xl"
        schema={noteSchema}
        defaultValues={{ title: note?.title ?? '', content: note?.content ?? '', noteType: note?.noteType ?? 'GENERAL' }}
        onSubmit={(values) => (note ? notesService.update(note.id, values) : notesService.create(moduleId, values))}
      >
        <TextField name="title" label="Title" autoFocus />
        <SelectField name="noteType" label="Category" options={NOTE_TYPE} />
        <TextAreaField name="content" label="Content" className="min-h-[260px] font-mono" hint="Wrap code in ``` to format it." />
      </FormDialog>
      <ConfirmDialog
        open={dialog?.type === 'delete'}
        onClose={close}
        title={`Delete “${note?.title}”?`}
        onConfirm={() => notesService.remove(note.id)}
        onDone={refresh}
      />
    </section>
  );
}
