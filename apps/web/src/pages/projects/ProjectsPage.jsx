import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useRecoilState } from 'recoil';
import { LayoutGrid, List, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import FilterSelect from '@/components/common/FilterSelect';
import Pagination from '@/components/common/Pagination';
import { PageHeader } from '@/components/common/Display';
import { Async, EmptyState } from '@/components/common/States';
import ProjectActions from '@/components/projects/ProjectActions';
import ProjectCard from '@/components/projects/ProjectCard';
import ProjectFormDialog from '@/components/projects/ProjectFormDialog';
import ProjectTable from '@/components/projects/ProjectTable';
import { useAsync } from '@/hooks/useAsync';
import { useDebounce } from '@/hooks/useDebounce';
import { projectService } from '@/services/project.service';
import { projectViewState } from '@/store/atoms';
import { PROJECT_STATUS } from '@/utils/constants';

const SORTS = [
  { value: 'createdAt:desc', label: 'Newest first' },
  { value: 'createdAt:asc', label: 'Oldest first' },
  { value: 'targetDate:asc', label: 'Target date: soonest' },
  { value: 'targetDate:desc', label: 'Target date: latest' },
];

export default function ProjectsPage() {
  // The URL holds the filters, so header search and the back button just work.
  const [params, setParams] = useSearchParams();
  const search = params.get('search') ?? '';
  const status = params.get('status') ?? 'ALL';
  const sort = params.get('sort') ?? SORTS[0].value;
  const page = Number(params.get('page')) || 1;
  const [view, setView] = useRecoilState(projectViewState);
  const [creating, setCreating] = useState(false);
  const [input, setInput] = useState(search);
  const debounced = useDebounce(input);

  const update = (changes) => setParams((current) => {
    const next = new URLSearchParams(current);
    for (const [key, value] of Object.entries({ page: '', ...changes })) {
      if (value && value !== 'ALL') next.set(key, value);
      else next.delete(key);
    }
    return next;
  }, { replace: true });

  useEffect(() => { setInput(search); }, [search]);
  useEffect(() => {
    // Only react to typing, once it has settled.
    if (debounced === input && debounced !== search) update({ search: debounced });
  }, [debounced]); // eslint-disable-line react-hooks/exhaustive-deps

  const [sortBy, order] = sort.split(':');
  const state = useAsync(
    (signal) => projectService.list({ page, limit: 12, sortBy, order, search: search || undefined, status: status === 'ALL' ? undefined : status }, signal),
    [page, search, status, sort],
  );
  const reload = () => {
    // After deleting the only item on a later page, step back one.
    if (page > 1 && state.data?.data.length === 1) update({ page: String(page - 1) });
    state.reload();
  };

  return (
    <>
      <PageHeader title="All Projects">
        <Button onClick={() => setCreating(true)}><Plus /> New project</Button>
      </PageHeader>
      <div className="flex flex-wrap gap-2">
        <Input className="w-full sm:w-64" placeholder="Search by name…" aria-label="Search by name" maxLength={150} value={input} onChange={(e) => setInput(e.target.value)} />
        <FilterSelect aria-label="Filter by status" value={status} onChange={(v) => update({ status: v })} options={PROJECT_STATUS} allLabel="All statuses" />
        <FilterSelect aria-label="Sort" className="w-52" value={sort} onChange={(v) => update({ sort: v })} options={SORTS} />
        <div className="ml-auto flex gap-1">
          <Button size="icon" variant={view === 'grid' ? 'default' : 'outline'} onClick={() => setView('grid')} aria-label="Grid view" aria-pressed={view === 'grid'}><LayoutGrid /></Button>
          <Button size="icon" variant={view === 'list' ? 'default' : 'outline'} onClick={() => setView('list')} aria-label="List view" aria-pressed={view === 'list'}><List /></Button>
        </div>
      </div>
      <Async state={state}>
        {({ data, pagination }) => (
          <div className="space-y-4">
            {data.length === 0 && <EmptyState title={search || status !== 'ALL' ? 'No projects match' : 'No projects yet'} />}
            {data.length > 0 && view === 'grid' && (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {data.map((p) => <ProjectCard key={p.id} project={p} actions={<ProjectActions project={p} onChanged={state.reload} onDeleted={reload} />} />)}
              </div>
            )}
            {data.length > 0 && view === 'list' && <ProjectTable projects={data} onChanged={reload} />}
            <Pagination pagination={pagination} onPage={(n) => update({ page: String(n) })} />
          </div>
        )}
      </Async>
      <ProjectFormDialog open={creating} onClose={() => setCreating(false)} onSaved={state.reload} />
    </>
  );
}
