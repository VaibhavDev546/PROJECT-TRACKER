import { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import FilterSelect from '@/components/common/FilterSelect';
import Pagination from '@/components/common/Pagination';
import { PageHeader, ProgressValue, Stat } from '@/components/common/Display';
import { Async } from '@/components/common/States';
import FeatureList from '@/components/features/FeatureList';
import Timeline from '@/components/history/Timeline';
import ModuleFormDialog from '@/components/modules/ModuleFormDialog';
import NoteList from '@/components/notes/NoteList';
import { useAction } from '@/hooks/useAction';
import { useAsync } from '@/hooks/useAsync';
import { useCrumbs } from '@/hooks/useCrumbs';
import { historyService } from '@/services/history.service';
import { moduleService } from '@/services/module.service';
import { projectService } from '@/services/project.service';
import { MODULE_STATUS } from '@/utils/constants';
import { formatDate } from '@/utils/format';

function ModuleHistory({ moduleId }) {
  const [page, setPage] = useState(1);
  const state = useAsync((s) => historyService.module(moduleId, { page, limit: 20 }, s), [moduleId, page]);
  return (
    <Async state={state}>
      {({ data, pagination }) => (
        <div className="space-y-4">
          <Card><CardContent><Timeline items={data} /></CardContent></Card>
          <Pagination pagination={pagination} onPage={setPage} />
        </div>
      )}
    </Async>
  );
}

function ModuleView({ module, reload }) {
  const navigate = useNavigate();
  const [dialog, setDialog] = useState(null);
  const [params, setParams] = useSearchParams();
  const { run } = useAction();
  const project = useAsync(async (s) => (await projectService.get(module.projectId, s)).data, [module.projectId]);
  useCrumbs([
    { label: 'Home', to: '/' },
    { label: project.data?.name ?? 'Project', to: `/projects/${module.projectId}` },
    { label: module.name },
  ]);

  return (
    <>
      <PageHeader title={module.name}>
        <FilterSelect aria-label="Module status" value={module.status} options={MODULE_STATUS}
          onChange={async (status) => { if (await run(() => moduleService.setStatus(module.id, status), 'Status updated')) reload(); }} />
        <Button variant="outline" onClick={() => setDialog('edit')}><Pencil /> Edit</Button>
        <Button variant="outline" onClick={() => setDialog('delete')}><Trash2 /> Delete</Button>
      </PageHeader>
      <Tabs value={params.get('tab') ?? 'overview'} onValueChange={(tab) => setParams({ tab }, { replace: true })}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="notes">Development Notes</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardContent className="space-y-4">
              <p className="whitespace-pre-wrap break-words text-sm">{module.description}</p>
              <p className="text-sm text-muted-foreground">Started: {formatDate(module.startDate)} · Completed: {formatDate(module.completedAt)}</p>
              <ProgressValue value={module.progress} />
            </CardContent>
          </Card>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            <Stat label="Total features" value={module.totalFeatures} />
            <Stat label="Completed" value={module.completedFeatures} />
            <Stat label="Pending" value={module.pendingFeatures} />
            <Stat label="In progress" value={module.inProgressFeatures} />
            <Stat label="Blocked" value={module.blockedFeatures} />
          </div>
        </TabsContent>
        <TabsContent value="features"><FeatureList moduleId={module.id} onChanged={reload} /></TabsContent>
        <TabsContent value="notes"><NoteList moduleId={module.id} onChanged={reload} /></TabsContent>
        <TabsContent value="history"><ModuleHistory moduleId={module.id} /></TabsContent>
      </Tabs>
      <ModuleFormDialog open={dialog === 'edit'} onClose={() => setDialog(null)} module={module} onSaved={reload} />
      <ConfirmDialog
        open={dialog === 'delete'}
        onClose={() => setDialog(null)}
        title={`Delete “${module.name}”?`}
        description="Its features and notes are deleted too."
        onConfirm={() => moduleService.remove(module.id)}
        onDone={() => navigate(`/projects/${module.projectId}`, { replace: true })}
      />
    </>
  );
}

export default function ModuleDetailsPage() {
  const { moduleId } = useParams();
  const state = useAsync(async (s) => (await moduleService.get(moduleId, s)).data, [moduleId]);
  return <Async state={state}>{(module) => <ModuleView module={module} reload={state.reload} />}</Async>;
}
