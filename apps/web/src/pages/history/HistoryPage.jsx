import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import FilterSelect from '@/components/common/FilterSelect';
import Pagination from '@/components/common/Pagination';
import { PageHeader } from '@/components/common/Display';
import { Async } from '@/components/common/States';
import Timeline from '@/components/history/Timeline';
import { useAsync } from '@/hooks/useAsync';
import { historyService } from '@/services/history.service';
import { moduleService } from '@/services/module.service';
import { projectService } from '@/services/project.service';
import { ACTIONS } from '@/utils/constants';

// Date inputs are local days; the API takes exact instants.
const toInstant = (day, time) => (day ? new Date(`${day}T${time}`).toISOString() : undefined);
const toOptions = (items = []) => items.map((i) => ({ value: i.id, label: i.name }));

export default function HistoryPage() {
  const [params] = useSearchParams();
  const initial = { projectId: params.get('project') ?? 'ALL', moduleId: 'ALL', action: 'ALL', from: '', to: '' };
  const [filters, setFilters] = useState(initial);
  const [page, setPage] = useState(1);
  const set = (changes) => {
    setFilters((f) => ({ ...f, ...changes }));
    setPage(1);
  };
  const { projectId, moduleId, action, from, to } = filters;
  const invalidRange = from && to && from > to;

  const projects = useAsync((s) => projectService.all(s), []);
  const modules = useAsync(async (s) => (projectId === 'ALL' ? [] : (await moduleService.list(projectId, s)).data), [projectId]);
  const pick = (v) => (v === 'ALL' ? undefined : v);
  const history = useAsync(
    (s) => (invalidRange
      ? Promise.resolve({ data: [] })
      : historyService.all({ page, limit: 20, projectId: pick(projectId), moduleId: pick(moduleId), action: pick(action), from: toInstant(from, '00:00:00'), to: toInstant(to, '23:59:59.999') }, s)),
    [page, filters],
  );

  return (
    <>
      <PageHeader title="Progress History" description="Every change, newest first." />
      <div className="flex flex-wrap items-end gap-2">
        <FilterSelect aria-label="Project" className="w-52" value={projectId} onChange={(v) => set({ projectId: v, moduleId: 'ALL' })} options={toOptions(projects.data ?? [])} allLabel="All projects" />
        <FilterSelect aria-label="Module" className="w-52" value={moduleId} onChange={(v) => set({ moduleId: v })} options={toOptions(modules.data ?? [])} allLabel={projectId === 'ALL' ? 'Select a project first' : 'All modules'} />
        <FilterSelect aria-label="Activity type" className="w-52" value={action} onChange={(v) => set({ action: v })} options={ACTIONS} allLabel="All activity" />
        {[['from', 'From'], ['to', 'To']].map(([key, label]) => (
          <div key={key} className="space-y-1">
            <Label htmlFor={key}>{label}</Label>
            <Input id={key} type="date" className="w-40" value={filters[key]} onChange={(e) => set({ [key]: e.target.value })} />
          </div>
        ))}
        <Button variant="ghost" onClick={() => set({ projectId: 'ALL', moduleId: 'ALL', action: 'ALL', from: '', to: '' })}>Clear</Button>
      </div>
      {invalidRange && <p className="text-sm text-destructive">The “From” date must not be after the “To” date.</p>}
      {(projects.error || modules.error) && <p className="text-sm text-destructive">Some filter options could not be loaded.</p>}
      <Async state={history}>
        {({ data, pagination }) => (
          <div className="space-y-4">
            <Card><CardContent><Timeline items={data} emptyTitle="No activity matches" /></CardContent></Card>
            <Pagination pagination={pagination} onPage={setPage} />
          </div>
        )}
      </Async>
    </>
  );
}
